export default function SareeCard({
  imageUrl,
  onLike,
  showLikes,
  likes,
  onRemove
}) {
  return (
    <div className="saree-card">
      {/* Small remove icon per card */}
      {onRemove && (
        <button
          className="remove-btn"
          onClick={onRemove}
          title="Remove"
        >
          ×
        </button>
      )}

      <img src={imageUrl} alt="saree" />

      {showLikes && <p>❤️ {likes} likes</p>}

      {onLike && <button onClick={onLike}>Like</button>}
    </div>
  );
}
