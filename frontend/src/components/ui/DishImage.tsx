'use client';

const gradients = [
  'from-red-700 to-red-500',
  'from-green-700 to-green-500',
  'from-yellow-600 to-yellow-400',
  'from-orange-700 to-orange-500',
  'from-purple-700 to-purple-500',
  'from-blue-700 to-blue-500',
  'from-teal-700 to-teal-500',
  'from-pink-700 to-pink-500',
];

const foodEmojis = ['🍛', '🍗', '🥘', '🍜', '🍝', '🌯', '🥟', '🍱', '🍚', '🥮', '🍢', '🍡', '🧆', '🥗', '🍲', '🍤', '🫓', '🥖', '🧋', '🫖', '🍮', '🍨', '🍩', '🎂'];

export default function DishImage({ name, src, className = 'w-full h-48 object-cover' }: { name: string; src?: string; className?: string }) {
  const index = name.length % gradients.length;
  const emoji = foodEmojis[name.length % foodEmojis.length];
  const initial = name.charAt(0).toUpperCase();

  if (src) {
    return (
      <div className={`${className} relative overflow-hidden`}>
        <img src={src} alt={name} className="w-full h-full object-cover absolute inset-0" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        <div className={`w-full h-full bg-gradient-to-br ${gradients[index]} flex items-center justify-center`}>
          <span className="text-4xl mr-1">{emoji}</span>
          <span className="text-3xl font-bold text-white/80">{initial}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} bg-gradient-to-br ${gradients[index]} flex items-center justify-center`}>
      <span className="text-4xl mr-1">{emoji}</span>
      <span className="text-3xl font-bold text-white/80">{initial}</span>
    </div>
  );
}
