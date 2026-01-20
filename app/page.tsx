import { ContactSection } from "@/components/contact-section"
import { HeroSection } from "@/components/hero-section"
import { Layout } from "@/components/layout"
import { ServicesSection } from "@/components/services-section"
import { SuccessGallery } from "@/components/success-gallery"
import { HealthTips } from "@/components/health-tips"
import { ProfileSection } from "@/components/profile-section"
import { FeedbackSection } from "@/components/feedback-section"

export default function Page() {
  return (
      <Layout>
        <HeroSection />
        <ProfileSection />
        <ServicesSection />
        <SuccessGallery />
        <HealthTips />
        <FeedbackSection />
        <ContactSection />
      </Layout>
  )
}
