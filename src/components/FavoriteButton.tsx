type FavoriteButtonProps = {
  id: string;
  title: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

const FavoriteButton = ({
  id,
  title,
  isFavorite,
  onToggleFavorite,
}: FavoriteButtonProps) => (
  <button
    type="button"
    aria-pressed={isFavorite}
    aria-label={
      isFavorite ? `Remove ${title} from favorites` : `Add ${title} to favorites`
    }
    onClick={() => onToggleFavorite(id)}
    className={`absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full bg-white/90 shadow transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
      isFavorite ? "text-rose-600" : "text-slate-600"
    }`}
  >
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="size-6"
      fill={isFavorite ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    >
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.5 4.5c2.2 0 3.9 1.2 5.5 3.2 1.6-2 3.3-3.2 5.5-3.2 3.8 0 5.6 3.9 4.1 7.3C19.5 16.4 12 21 12 21z" />
    </svg>
  </button>
);

export default FavoriteButton;
