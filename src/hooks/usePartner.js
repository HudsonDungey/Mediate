import { useEffect, useState } from 'react'
import { supabase } from '../config/supabase'
import { useAuth } from '../context/AuthContext'

export function usePartner() {
  const { profile } = useAuth()
  const [partner, setPartner] = useState(null)
  const [partnerResponses, setPartnerResponses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (profile?.partner_id) {
      fetchPartner()
      fetchPartnerResponses()
    } else {
      setLoading(false)
    }
  }, [profile?.partner_id])

  async function fetchPartner() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profile.partner_id)
        .single()

      if (error) throw error
      setPartner(data)
    } catch (err) {
      console.error('Error fetching partner:', err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchPartnerResponses() {
    if (!profile?.partner_id) return

    try {
      const { data, error } = await supabase
        .from('questionnaire_responses')
        .select('*')
        .eq('user_id', profile.partner_id)
        .order('created_at', { ascending: true })

      if (error) throw error
      setPartnerResponses(data || [])
    } catch (err) {
      console.error('Error fetching partner responses:', err)
    }
  }

  async function linkPartner(inviteCode) {
    if (!profile?.id) throw new Error('Profile not loaded yet')

    // Find user by invite code
    const { data: targetProfile, error: findError } = await supabase
      .from('profiles')
      .select('id, display_name')
      .eq('invite_code', inviteCode.trim().toLowerCase())
      .single()

    if (findError || !targetProfile) {
      throw new Error('No user found with that invite code')
    }

    if (targetProfile.id === profile.id) {
      throw new Error("You can't link with yourself!")
    }

    // Create partner request
    const { error: requestError } = await supabase
      .from('partner_requests')
      .insert({
        from_user_id: profile.id,
        to_user_id: targetProfile.id,
      })

    if (requestError) {
      if (requestError.code === '23505') {
        throw new Error('You already sent a request to this person')
      }
      throw requestError
    }

    return targetProfile
  }

  async function getPendingRequests() {
    if (!profile?.id) return []

    const { data, error } = await supabase
      .from('partner_requests')
      .select(`
        id,
        status,
        created_at,
        from_user_id,
        profiles!partner_requests_from_user_id_fkey (
          display_name,
          email
        )
      `)
      .eq('to_user_id', profile.id)
      .eq('status', 'pending')

    if (error) throw error
    return data || []
  }

  async function acceptRequest(requestId) {
    const { error } = await supabase.rpc('accept_partner_request', {
      request_id: requestId,
    })
    if (error) throw error
  }

  return {
    partner,
    partnerResponses,
    loading,
    linkPartner,
    getPendingRequests,
    acceptRequest,
    refreshPartner: fetchPartner,
    refreshPartnerResponses: fetchPartnerResponses,
  }
}
