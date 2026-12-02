import type { Language } from '@/content'
import { editorialImages } from '@/editorial-images'

export function EditorialImage({ image, language, sizes, hero = false }: {
  image: keyof typeof editorialImages
  language: Language
  sizes: string
  hero?: boolean
}) {
  const { variants, alt, caption, illustration } = editorialImages[image]
  const [width, height] = variants[variants.length - 1]
  const url = (size: number) => `/images/gap-v4/gap-${image}-${size}.webp`
  const label = language === 'fr' ? 'Image d’illustration' : 'Illustrative image'

  return (
    <figure className={hero ? 'editorial-image hero-photo' : 'editorial-image'}>
      <img src={url(variants[1][0])} srcSet={variants.map(([size]) => `${url(size)} ${size}w`).join(', ')}
        sizes={sizes} width={width} height={height} alt={alt[language]}
        loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} />
      <figcaption>{illustration && <span>{label} · </span>}{caption[language]}</figcaption>
    </figure>
  )
}
