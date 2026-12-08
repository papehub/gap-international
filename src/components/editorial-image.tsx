import type { Language } from '@/content'
import { editorialImages } from '@/editorial-images'

export function EditorialImage({ image, language, sizes }: {
  image: keyof typeof editorialImages
  language: Language
  sizes: string
}) {
  const { variants, alt, caption, illustration } = editorialImages[image]
  const [width, height] = variants[variants.length - 1]
  const url = (size: number) => `/images/gap-v4/gap-${image}-${size}.webp`
  const label = language === 'fr' ? 'Visuel d’illustration' : 'Illustrative visual'

  return (
    <figure className="editorial-image">
      <img src={url(variants[1][0])} srcSet={variants.map(([size]) => `${url(size)} ${size}w`).join(', ')}
        sizes={sizes} width={width} height={height} alt={alt[language]}
        loading="lazy" />
      <figcaption>{caption[language]}{illustration && <> · {label}</>}</figcaption>
    </figure>
  )
}
