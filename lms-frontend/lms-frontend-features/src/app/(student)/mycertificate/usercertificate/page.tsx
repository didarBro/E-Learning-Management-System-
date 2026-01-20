'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Download, Share2, Award, Calendar, CheckCircle, ExternalLink } from 'lucide-react'

interface Certificate {
  id: number
  courseTitle: string
  courseImage: string
  certificateNumber: string
  issueDate: string
  completionDate: string
  instructor: string
  grade?: string
  hours: number
}

export default function UserCertificatePage() {
  const [certificates] = useState<Certificate[]>([
    {
      id: 1,
      courseTitle: 'Complete C# Unity 3D Game Development in Unity 6',
      courseImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      certificateNumber: 'CERT-2024-001234',
      issueDate: 'March 15, 2024',
      completionDate: 'March 10, 2024',
      instructor: 'Rick Davidson, GameDev.tv Team',
      grade: 'A+',
      hours: 45.5,
    },
    {
      id: 2,
      courseTitle: 'Business Analyst Certificate',
      courseImage: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
      certificateNumber: 'CERT-2024-001567',
      issueDate: 'February 28, 2024',
      completionDate: 'February 25, 2024',
      instructor: 'Vipesh Singla, MBA, Certified SAFe Agile Coach',
      grade: 'A',
      hours: 35.5,
    },
    {
      id: 3,
      courseTitle: 'Microsoft Excel - The Complete Excel Data Analysis Course',
      courseImage: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      certificateNumber: 'CERT-2024-001890',
      issueDate: 'January 20, 2024',
      completionDate: 'January 18, 2024',
      instructor: 'Click Learning',
      hours: 3,
    },
  ])

  const handleDownload = (certificateId: number) => {
    // This would typically download the certificate PDF
    console.log('Downloading certificate:', certificateId)
    // You can implement actual download functionality here
  }

  const handleShare = (certificateId: number) => {
    // This would typically share the certificate
    console.log('Sharing certificate:', certificateId)
    // You can implement actual share functionality here
  }

  if (certificates.length === 0) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 flex flex-col">
          {/* Header Section */}
          <div className="text-white pt-20 w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
              <div className="space-y-3">
                <h1 className="text-4xl text-black font-bold">My Certificates</h1>
                <div className="border-b border-gray-300 pt-4 "></div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
            <div className="flex flex-col items-center justify-center text-center py-16">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <Award className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No certificates yet</h2>
              <p className="text-gray-600 mb-8 max-w-md">
                Complete courses to earn certificates! Certificates will appear here once you finish a course.
              </p>
              <Link
                href="/MyLearning/userlearning"
                className="px-8 py-3 text-white rounded-md font-medium transition-colors hover:opacity-90 inline-flex items-center gap-2"
                style={{ backgroundColor: '#164E4B' }}
              >
                Browse My Learning
                <ExternalLink className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 flex flex-col">
        {/* Header Section */}
        <div className="text-white pt-20 w-full ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
            <div className="space-y-3">
              <h1 className="text-4xl text-black font-bold">My Certificates</h1>
              <div className="border-b border-gray-900 pt-4 w-65"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Certificates Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certificates.map((certificate) => (
            <div
              key={certificate.id}
              className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Certificate Preview */}
              <div className="relative bg-linear-to-br from-yellow-50 to-orange-50 p-8 border-b border-gray-200">
                <div className="text-center">
                  {/* Certificate Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="w-20 h-20 rounded-full bg-linear-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                      <Award className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Certificate Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Certificate of Completion</h3>
                  <p className="text-sm text-gray-600 mb-4">This is to certify that</p>
                  
                  {/* Course Title */}
                  <h4 className="text-base font-semibold text-gray-800 mb-6 line-clamp-2">
                    {certificate.courseTitle}
                  </h4>

                  {/* Certificate Number */}
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mb-4">
                    <span>Certificate No:</span>
                    <span className="font-mono font-semibold">{certificate.certificateNumber}</span>
                  </div>

                  {/* Grade Badge */}
                  {certificate.grade && (
                    <div className="inline-block px-4 py-1 bg-yellow-400 text-yellow-900 rounded-full text-sm font-bold mb-4">
                      Grade: {certificate.grade}
                    </div>
                  )}
                </div>
              </div>

              {/* Course Image and Details */}
              <div className="p-6">
                <div className="flex gap-4 mb-4">
                  {/* Course Image */}
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={certificate.courseImage}
                      alt={certificate.courseTitle}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>

                  {/* Course Info */}
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">
                      {certificate.courseTitle}
                    </h5>
                    <p className="text-xs text-gray-600 mb-3 line-clamp-1">
                      {certificate.instructor}
                    </p>

                    {/* Certificate Details */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Calendar className="w-3 h-3" />
                        <span>Issued: {certificate.issueDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <span>Completed: {certificate.completionDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Award className="w-3 h-3" />
                        <span>{certificate.hours} hours</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleDownload(certificate.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-white rounded-md font-medium transition-colors hover:opacity-90"
                    style={{ backgroundColor: '#164E4B' }}
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                  <button
                    onClick={() => handleShare(certificate.id)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 text-gray-700 border border-gray-300 rounded-md font-medium hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">{certificates.length}</div>
            <div className="text-gray-600 text-sm">Certificates Earned</div>
          </div>
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">
              {certificates.reduce((sum, cert) => sum + cert.hours, 0)}
            </div>
            <div className="text-gray-600 text-sm">Total Hours Completed</div>
          </div>
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">
              {certificates.filter(cert => cert.grade).length}
            </div>
            <div className="text-gray-600 text-sm">Graded Certificates</div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

