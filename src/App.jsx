import React, { useState } from 'react';

/**
 * Dr. R. L. Meena - Ayushi Enviro Services Contact Card
 * UPDATED VERSION WITH:
 * - Share Page functionality (WhatsApp, Facebook, Email, etc.)
 * - Download vCard (.vcf file) for easy contact import
 * - Real company logo and profile photo
 * - Google Maps integration
 */

export default function App() {
  const [copied, setCopied] = useState('');
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  // Download vCard function
  const downloadVCard = () => {
    const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:Dr. R. L. Meena
N:Meena;R. L.;;;
TITLE:Chief Executive Officer & Principal Advisor
ORG:Ayushi Enviro Services Pvt. Ltd.
TEL;TYPE=WORK,VOICE:+91-9887404521
TEL;TYPE=WORK,VOICE:+91-9214337293
TEL;TYPE=WORK,VOICE:+91-0141-2940598
EMAIL;TYPE=WORK:info@ayushienviro.com
EMAIL;TYPE=WORK:ayushienviro@gmail.com
EMAIL;TYPE=WORK:drramji.aes@gmail.com
ADR;TYPE=WORK:;;FF-49, JTM Mall, Near Jagatpura Flyover;Model Town, Malviya Nagar;Jaipur;302017;Rajasthan
URL:https://www.ayushienviro.com
NOTE:Environmental governance professional with 21+ years of experience in Environmental Clearance (EC), EIA studies, regulatory approvals, compliance management and sustainability advisory for infrastructure, industrial, mining and building projects across India.
END:VCARD`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vCardContent));
    element.setAttribute('download', 'Dr-R-L-Meena-Contact.vcf');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Share page function
  const shareToSocialMedia = (platform) => {
    const currentUrl = window.location.href;
    const pageTitle = 'Dr. R. L. Meena - Ayushi Enviro Services';
    const description = 'Contact card of Dr. R. L. Meena, CEO & Principal Advisor at Ayushi Enviro Services Pvt. Ltd.';

    const shareUrls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(pageTitle + ' - ' + currentUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(pageTitle)}&url=${encodeURIComponent(currentUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      email: `mailto:?subject=${encodeURIComponent(pageTitle)}&body=${encodeURIComponent(description + '\n\n' + currentUrl)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(pageTitle)}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  // Web Share API (for devices that support it)
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Dr. R. L. Meena - Ayushi Enviro Services',
          text: 'Contact card of Dr. R. L. Meena, CEO & Principal Advisor',
          url: window.location.href,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.log('Error sharing:', err);
        }
      }
    } else {
      // Fallback to showing share menu
      setShowShareMenu(!showShareMenu);
    }
  };

  const contactInfo = {
    name: 'Dr. R. L. Meena',
    title: 'CEO & Principal Advisor',
    bio: 'Environmental governance professional with 21+ years of experience in Environmental Clearance (EC), EIA studies, regulatory approvals, compliance management and sustainability advisory for infrastructure, industrial, mining and building projects across India.',
    company: 'Ayushi Enviro Services Pvt. Ltd.',
    address: {
      line1: 'FF-49, JTM Mall, Near Jagatpura Flyover',
      line2: 'Model Town, Malviya Nagar',
      line3: 'Jaipur – 302017, Rajasthan, India',
      googleMapsUrl: 'https://www.google.com/maps/search/FF-49+JTM+Mall+Near+Jagatpura+Flyover+Jaipur+302017'
    },
    phones: [
      { number: '+919887404521', display: '+91-9887404521' },
      { number: '+919214337293', display: '+91-9214337293' },
      { number: '01412940598', display: '0141-2940598' }
    ],
    emails: [
      'info@ayushienviro.com',
      'ayushienviro@gmail.com',
      'drramji.aes@gmail.com'
    ],
    website: 'www.ayushienviro.com',
    websiteUrl: 'https://www.ayushienviro.com'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-gray-100 flex items-center justify-center p-4">
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .card-container {
          animation: slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .logo-section {
          animation: fadeInDown 0.8s ease-out;
        }

        .profile-photo {
          animation: fadeInScale 0.8s ease-out 0.2s backwards;
        }

        .contact-buttons {
          animation: fadeInUp 0.8s ease-out 0.4s backwards;
        }

        .social-buttons {
          animation: fadeInUp 0.8s ease-out 0.5s backwards;
        }

        .share-menu {
          animation: popIn 0.3s ease-out;
        }

        .btn-hover {
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .btn-hover:hover {
          transform: translateY(-2px);
        }

        .btn-primary {
          background: linear-gradient(135deg, #008055 0%, #005a39 100%);
          color: white;
          border: none;
        }

        .btn-primary:hover {
          box-shadow: 0 8px 20px rgba(0, 128, 85, 0.25);
        }

        .btn-secondary {
          background: linear-gradient(135deg, #0088cc 0%, #006ba3 100%);
          color: white;
          border: none;
        }

        .btn-secondary:hover {
          box-shadow: 0 8px 20px rgba(0, 136, 204, 0.25);
        }

        .btn-outline {
          border: 2px solid #e0e0e0;
          background: white;
          color: #333;
        }

        .btn-outline:hover {
          border-color: #008055;
          color: #008055;
          background-color: #f8faf9;
        }

        .btn-map {
          border: 2px solid #d4a574;
          background: white;
          color: #d4a574;
        }

        .btn-map:hover {
          border-color: #c89968;
          color: #c89968;
          background-color: #fdf9f4;
        }

        .btn-share {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          color: white;
          border: none;
        }

        .btn-share:hover {
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.25);
        }

        .btn-vcard {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          color: white;
          border: none;
        }

        .btn-vcard:hover {
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.25);
        }

        .info-link {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .info-link:hover {
          color: #008055;
        }

        .copy-feedback {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #008055;
          color: white;
          padding: 12px 20px;
          border-radius: 8px;
          animation: slideIn 0.3s ease-out;
          z-index: 50;
          font-weight: 500;
        }

        .clickable {
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .clickable:hover {
          color: #008055;
        }

        .logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .address-clickable {
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .address-clickable:hover {
          color: #0088cc;
        }

        .share-menu-container {
          position: relative;
          width: 100%;
        }

        .share-dropdown {
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          padding: 12px;
          margin-bottom: 12px;
          z-index: 100;
          min-width: 280px;
        }

        .share-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .share-option {
          padding: 12px;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          cursor: pointer;
          text-align: center;
          transition: all 0.2s ease;
          font-size: 14px;
          font-weight: 500;
        }

        .share-option:hover {
          border-color: #6366f1;
          background-color: #f0f0ff;
          transform: translateY(-2px);
        }

        .share-option-icon {
          font-size: 20px;
          margin-bottom: 4px;
        }

        .share-option-text {
          font-size: 12px;
          color: #666;
        }

        .vcard-download-section {
          text-align: center;
          padding-top: 8px;
          border-top: 1px solid #e0e0e0;
          margin-top: 8px;
        }

        .vcard-download-btn {
          width: 100%;
          padding: 8px;
          background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .vcard-download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(236, 72, 153, 0.25);
        }

        .close-share {
          position: absolute;
          top: 8px;
          right: 8px;
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          color: #999;
        }

        .close-share:hover {
          color: #333;
        }
      `}</style>

      <div className="card-container max-w-md w-full">
        <div className="bg-white rounded-3xl p-10 shadow-2xl">
          {/* Logo Section */}
          <div className="logo-section mb-8 flex justify-center">
            <div className="w-24 h-24 bg-white rounded-2xl p-2 shadow-lg">
              <img 
                src="/images/logo.jpeg" 
                alt="Ayushi Enviro Services Logo"
                className="logo-img"
              />
            </div>
          </div>

          {/* Profile Section */}
          <div className="mb-8">
            <div className="profile-photo mx-auto mb-6 w-32 h-40 rounded-2xl overflow-hidden border-4 border-gray-100 shadow-xl">
              <img 
                src="/images/profile.jpeg" 
                alt="Dr. R. L. Meena"
                className="profile-img"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 text-center">{contactInfo.name}</h1>
            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-widest text-center mt-2">
              {contactInfo.title}
            </p>
          </div>

          {/* Bio Section */}
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded mb-8">
            <p className="text-xs leading-relaxed text-gray-700">
              {contactInfo.bio}
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="contact-buttons space-y-3 mb-8">
            <a
              href={`tel:${contactInfo.phones[0].number}`}
              className="btn-hover btn-primary w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 no-underline block"
            >
              <span>📞</span> Call Now
            </a>
            <a
              href={`mailto:${contactInfo.emails[0]}`}
              className="btn-hover btn-secondary w-full py-3 px-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 no-underline block"
            >
              <span>✉️</span> Send Email
            </a>
            <a
              href={contactInfo.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover btn-map w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 no-underline block"
            >
              <span>📍</span> View on Maps
            </a>
            <a
              href={contactInfo.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hover btn-outline w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 no-underline block"
            >
              <span>🌐</span> Visit Website
            </a>
          </div>

          {/* Share and vCard Buttons */}
          <div className="social-buttons space-y-3 mb-8">
            <div className="share-menu-container">
              <button
                onClick={handleNativeShare}
                className="btn-hover btn-share w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <span>🔗</span> Share This Page
              </button>
              
              {showShareMenu && (
                <div className="share-dropdown share-menu">
                  <button 
                    className="close-share"
                    onClick={() => setShowShareMenu(false)}
                  >
                    ✕
                  </button>
                  <div className="share-options">
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('whatsapp');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">💬</div>
                      <div className="share-option-text">WhatsApp</div>
                    </div>
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('facebook');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">👍</div>
                      <div className="share-option-text">Facebook</div>
                    </div>
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('twitter');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">𝕏</div>
                      <div className="share-option-text">Twitter</div>
                    </div>
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('linkedin');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">💼</div>
                      <div className="share-option-text">LinkedIn</div>
                    </div>
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('telegram');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">✈️</div>
                      <div className="share-option-text">Telegram</div>
                    </div>
                    <div 
                      className="share-option"
                      onClick={() => {
                        shareToSocialMedia('email');
                        setShowShareMenu(false);
                      }}
                    >
                      <div className="share-option-icon">📧</div>
                      <div className="share-option-text">Email</div>
                    </div>
                  </div>
                  <div className="vcard-download-section">
                    <button 
                      className="vcard-download-btn"
                      onClick={() => {
                        downloadVCard();
                        setShowShareMenu(false);
                      }}
                    >
                      📥 Download vCard (.vcf)
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={downloadVCard}
              className="btn-hover btn-vcard w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <span>📥</span> Download vCard
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-200 my-8"></div>

          {/* Company Information */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">{contactInfo.company}</h3>
            </div>

            {/* Address with Google Maps Link */}
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">📍 Address</p>
              <a
                href={contactInfo.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="address-clickable text-gray-700 hover:text-blue-600 text-xs leading-relaxed no-underline"
                title="Click to view on Google Maps"
              >
                {contactInfo.address.line1}<br />
                {contactInfo.address.line2}<br />
                {contactInfo.address.line3}
              </a>
            </div>

            {/* Phone */}
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">📞 Phone</p>
              <div className="space-y-1">
                {contactInfo.phones.map((phone, idx) => (
                  <div
                    key={idx}
                    className="clickable text-gray-700 hover:text-emerald-600"
                    onClick={() => handleCopy(phone.number, `phone${idx}`)}
                    title="Click to copy"
                  >
                    <a href={`tel:${phone.number}`} className="info-link">
                      {phone.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Email */}
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">📧 Email</p>
              <div className="space-y-1">
                {contactInfo.emails.map((email, idx) => (
                  <div
                    key={idx}
                    className="clickable text-gray-700 hover:text-emerald-600"
                    onClick={() => handleCopy(email, `email${idx}`)}
                    title="Click to copy"
                  >
                    <a href={`mailto:${email}`} className="info-link">
                      {email}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Website */}
            <div>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-2">🌐 Website</p>
              <a
                href={contactInfo.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="info-link text-blue-600 hover:text-blue-800"
              >
                {contactInfo.website}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copy Feedback Toast */}
      {copied && (
        <div className="copy-feedback">
          ✓ Copied to clipboard!
        </div>
      )}
    </div>
  );
}