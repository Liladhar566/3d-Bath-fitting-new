import { motion } from 'framer-motion'
import ImageWithFallback from '@/components/ImageWithFallback'
import { siteConfig } from '@/config/site'
import { clientAsset } from '@/clients/assets'

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
}

export default function About() {
  const { about } = siteConfig

  return (
    <div className="w-full bg-ivory">
      {/* ── Hero Statement ── */}
      <section className="pt-32 md:pt-44 pb-[clamp(64px,10vw,120px)] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="type-eyebrow text-bronze tracking-widest mb-4">
            ABOUT US
          </p>
          <h1 className="type-h1 text-charcoal mb-6">
            {about.heroStatement}
          </h1>
          <p className="type-body text-metal max-w-2xl mx-auto">
            {about.heroText}
          </p>
        </motion.div>
      </section>

      {/* ── Alternating Sections ── */}
      {about.sections.map((section, index) => {
        const imageFirst = index % 2 === 0
        const imageSrc = section.image
          ? section.image.startsWith('/') || section.image.startsWith('http')
            ? section.image
            : clientAsset(`about/${section.image}`)
          : undefined

        return (
          <section
            key={section.title}
            className="py-[clamp(48px,8vw,96px)] px-6 md:px-12 border-t border-line/40"
          >
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className={`max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${
                imageFirst ? '' : 'md:[direction:rtl]'
              }`}
            >
              {/* Image */}
              <div className={`overflow-hidden bg-line/20 ${imageFirst ? '' : 'md:[direction:ltr]'}`}>
                <ImageWithFallback
                  src={imageSrc}
                  alt={section.title}
                  label={section.title}
                  className="w-full aspect-[4/3] object-cover"
                  fallbackClassName="w-full aspect-[4/3]"
                  loading="lazy"
                />
              </div>

              {/* Text */}
              <div className={`flex flex-col justify-center ${imageFirst ? '' : 'md:[direction:ltr]'}`}>
                <p className="type-eyebrow text-bronze tracking-widest mb-3">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="type-h2 text-charcoal mb-4">
                  {section.title}
                </h2>
                <p className="type-body text-metal max-w-lg">
                  {section.text}
                </p>
              </div>
            </motion.div>
          </section>
        )
      })}
    </div>
  )
}
