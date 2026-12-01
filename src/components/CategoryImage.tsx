import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { CategoryId } from '../types/curio';
import { CATEGORY_MAP, TOPIC_MAP } from '../data';
import { getTopicImage } from '../utils/topicImage';

interface CategoryImageProps {
  categoryId: CategoryId;
  /** When given, the article's illustration is shown instead of the category cover. */
  topicId?: string;
  alt: string;
  className?: string;
}

export function CategoryImage({ categoryId, topicId, alt, className = '' }: CategoryImageProps) {
  const category = CATEGORY_MAP[categoryId];
  const src = getTopicImage(category, topicId ? TOPIC_MAP[topicId] : undefined);
  // Remember which src failed so moving to another article retries its image.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF4FF] to-[#E9F5DF] text-[#13284B] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-7 h-7 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium text-center opacity-75">
          {category.nameEn}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        onError={() => setFailedSrc(src)}
        className={`w-full h-full object-cover object-center transition-transform duration-300`}
      />
    </div>
  );
}
