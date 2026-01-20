'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useGetProfileQuery, useUpdateProfileMutation } from '@/features/user/userApi'
import { toast } from 'sonner'

export default function MyProfilePage() {
  const { user } = useAuth()
  const { data: profileResponse, isLoading } = useGetProfileQuery()
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation()
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState<{
    firstName: string | null
    lastName: string | null
    email: string | null
    phone: string | null
    bio: string | null
    avatarUrl: string | null
    dateOfBirth: string | null
    street: string | null
    city: string | null
    stateVal: string | null
    zipCode: string | null
    country: string | null
  }>({
    firstName: null,
    lastName: null,
    email: null,
    phone: null,
    bio: null,
    avatarUrl: null,
    dateOfBirth: null,
    street: null,
    city: null,
    stateVal: null,
    zipCode: null,
    country: null
  })

  // Function to get user initials
  const getUserInitials = (name: string | undefined | null): string => {
    if (!name) return ''
    const trimmedName = name.trim()
    if (trimmedName.length === 0) return ''
    if (trimmedName.length === 1) return trimmedName[0].toUpperCase()
    return (trimmedName[0] + trimmedName[trimmedName.length - 1]).toUpperCase()
  }

  // Initialize form values when profile loads
  useEffect(() => {
    const data = profileResponse?.data
    if (data) {
      setTimeout(() => {
        setForm({
          firstName: data.firstName ?? null,
          lastName: data.lastName ?? null,
          email: data.email ?? null,
          phone: data.phone ?? null,
          bio: data.bio ?? null,
          avatarUrl: data.avatarUrl ?? null,
          dateOfBirth: data.dateOfBirth ?? null,
          street: data.address?.street ?? null,
          city: data.address?.city ?? null,
          stateVal: data.address?.state ?? null,
          zipCode: data.address?.zipCode ?? null,
          country: data.address?.country ?? null
        })
      }, 0)
    } else if (user) {
      // Fallback to minimal user from Auth if API not yet loaded
      setTimeout(() => {
        setForm((prev) => ({
          ...prev,
          firstName: user.name ?? null,
          email: user.email ?? null
        }))
      }, 0)
    }
  }, [profileResponse, user])


  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleCancel = () => {
    const data = profileResponse?.data
    if (data) {
      setForm({
        firstName: data.firstName ?? null,
        lastName: data.lastName ?? null,
        email: data.email ?? null,
        phone: data.phone ?? null,
        bio: data.bio ?? null,
        avatarUrl: data.avatarUrl ?? null,
        dateOfBirth: data.dateOfBirth ?? null,
        street: data.address?.street ?? null,
        city: data.address?.city ?? null,
        stateVal: data.address?.state ?? null,
        zipCode: data.address?.zipCode ?? null,
        country: data.address?.country ?? null
      })
    }
    setIsEditing(false)
  }

  const handleSave = async () => {
    try {
      const response = await updateProfile({
        firstName: form.firstName ?? null,
        lastName: form.lastName ?? null,
        phone: form.phone ?? null,
        bio: form.bio ?? null,
        avatarUrl: form.avatarUrl ?? null,
        dateOfBirth: form.dateOfBirth ?? null,
        address: {
          street: form.street ?? null,
          city: form.city ?? null,
          state: form.stateVal ?? null,
          zipCode: form.zipCode ?? null,
          country: form.country ?? null
        }
      }).unwrap()
      
      // Update form with the response data to reflect any server-side changes
      if (response.data) {
        setForm({
          firstName: response.data.firstName ?? null,
          lastName: response.data.lastName ?? null,
          email: response.data.email ?? null,
          phone: response.data.phone ?? null,
          bio: response.data.bio ?? null,
          avatarUrl: response.data.avatarUrl ?? null,
          dateOfBirth: response.data.dateOfBirth ?? null,
          street: response.data.address?.street ?? null,
          city: response.data.address?.city ?? null,
          stateVal: response.data.address?.state ?? null,
          zipCode: response.data.address?.zipCode ?? null,
          country: response.data.address?.country ?? null
        })
      }
      
      toast.success(response.message || 'Profile updated successfully!')
      setIsEditing(false)
    } catch (error: unknown) {
      // RTK Query errors have the structure: { status: number, data: { message: string, ... } }
      let errorMessage = 'Failed to update profile. Please try again.'
      
      if (error && typeof error === 'object') {
        const rtkError = error as { 
          data?: { message?: string }; 
          status?: number;
          error?: string;
        }
        errorMessage = rtkError?.data?.message || rtkError?.error || errorMessage
      }
      
      toast.error(errorMessage)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-900 text-xl">Loading...</div>
      </div>
    )
  }

  const profile = profileResponse?.data
  const displayName = (form.firstName || '') && (form.lastName || '')
    ? `${form.firstName || ''} ${form.lastName || ''}`.trim()
    : form.firstName || form.lastName || user?.name || 'User'

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 flex flex-col">
        {/* Header Section */}
        <div className="text-white pt-20 w-full ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
            <div className="space-y-3">
              <h1 className="text-4xl text-black font-bold"> User Profile</h1>
              <div className="border-b border-gray-900 pt-4 w-50"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 w-full">
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar Section */}
            <div className="shrink-0">
              <div className="relative">
                <div className="flex items-center justify-center w-28 h-28 bg-gray-200 rounded-full font-semibold text-4xl text-gray-600 border-4 border-white shadow-lg">
                  {getUserInitials(displayName)}
                </div>
                <button className="absolute bottom-0 right-0 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full p-2 shadow-lg transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* User Info Section */}
            <div className="flex-1 text-center sm:text-left w-full">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {displayName}
              </h2>
              <p className="text-gray-700 mb-1 text-lg">{form.email || ''}</p>
              <p className="text-gray-500 text-sm">Member since {profile?.createdAt 
                ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                : 'Recently'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">0</div>
            <div className="text-gray-600 text-sm">Courses Enrolled</div>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">0</div>
            <div className="text-gray-600 text-sm">Courses Completed</div>
          </div>
          <Link
            href="/mycertificate/usercertificate"
            className="bg-white rounded-xl shadow-md border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="text-3xl font-bold text-yellow-500 mb-2">0</div>
            <div className="text-gray-600 text-sm">Certificates Earned</div>
          </Link>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Profile Details
            </h3>
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium rounded-lg transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isUpdating}
                  className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isUpdating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Save
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">First Name</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={form.firstName ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="Enter first name"
                  />
                ) : (
                  <p className="text-gray-900 font-medium text-lg">{form.firstName ?? 'null'}</p>
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Last Name</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={form.lastName ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="Enter last name"
                  />
                ) : (
                  <p className="text-gray-900 font-medium text-lg">{form.lastName ?? 'null'}</p>
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Email Address</p>
                {isEditing ? (
                  <input
                    type="email"
                    value={form.email ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="Enter email"
                  />
                ) : (
                  <p className="text-gray-900 font-medium text-lg">{form.email ?? 'null'}</p>
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Phone</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={form.phone ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="Enter phone"
                  />
                ) : (
                  <p className="text-gray-900 font-medium text-lg">{form.phone ?? 'null'}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <p className="text-gray-500 text-sm mb-1">Bio</p>
                {isEditing ? (
                  <textarea
                    value={form.bio ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="Tell us about yourself"
                    rows={3}
                  />
                ) : (
                  <p className="text-gray-900">{form.bio ?? 'null'}</p>
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Avatar URL</p>
                {isEditing ? (
                  <input
                    type="url"
                    value={form.avatarUrl ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, avatarUrl: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                    placeholder="https://..."
                  />
                ) : (
                  <p className="text-gray-900 break-all">{form.avatarUrl ?? 'null'}</p>
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">Date of Birth</p>
                {isEditing ? (
                  <input
                    type="date"
                    value={form.dateOfBirth ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, dateOfBirth: e.target.value || null }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                  />
                ) : (
                  <p className="text-gray-900">{form.dateOfBirth ?? 'null'}</p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Address</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <p className="text-gray-500 text-sm mb-1">Street</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={form.street ?? ''}
                      onChange={(e) => setForm((p) => ({ ...p, street: e.target.value || null }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="Street address"
                    />
                  ) : (
                    <p className="text-gray-900">{form.street ?? 'null'}</p>
                  )}
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">City</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={form.city ?? ''}
                      onChange={(e) => setForm((p) => ({ ...p, city: e.target.value || null }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="City"
                    />
                  ) : (
                    <p className="text-gray-900">{form.city ?? 'null'}</p>
                  )}
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">State</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={form.stateVal ?? ''}
                      onChange={(e) => setForm((p) => ({ ...p, stateVal: e.target.value || null }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="State"
                    />
                  ) : (
                    <p className="text-gray-900">{form.stateVal ?? 'null'}</p>
                  )}
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Zip Code</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={form.zipCode ?? ''}
                      onChange={(e) => setForm((p) => ({ ...p, zipCode: e.target.value || null }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="Zip code"
                    />
                  ) : (
                    <p className="text-gray-900">{form.zipCode ?? 'null'}</p>
                  )}
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">Country</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={form.country ?? ''}
                      onChange={(e) => setForm((p) => ({ ...p, country: e.target.value || null }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-gray-900"
                      placeholder="Country"
                    />
                  ) : (
                    <p className="text-gray-900">{form.country ?? 'null'}</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-1">Account Status</p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700 border border-green-200">
                Active
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
