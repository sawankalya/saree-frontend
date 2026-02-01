import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import SareeGrid from "../components/SareeGrid";
import SareeCard from "../components/SareeCard";

export default function Home() {
  const router = useRouter();
  const [sarees, setSarees] = useState([]);
  const [uploading, setUploading] = useState(false);

  // fetch sarees
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sarees`)
      .then(res => res.json())
      .then(setSarees);
  }, []);

  // upload saree
  const upload = e => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const reader = new FileReader();
    reader.onloadend = async () => {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sarees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: reader.result })
      });

      setUploading(false);
      location.reload();
    };

    reader.readAsDataURL(file);
  };

  // like saree (no UI change)
  const like = id => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sarees/${id}/like`, {
      method: "POST"
    });
  };
  const removeSaree = async id => {
  const ok = confirm("Remove this saree?");
  if (!ok) return;

  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sarees/${id}`, {
    method: "DELETE",
    headers: {
      "x-admin-key": "admin123"
    }
  });

  setSarees(prev => prev.filter(s => s._id !== id));
};

  return (
    <>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px"
        }}
      >
        <h2>Saree Selection</h2>

        <button onClick={() => router.push("/ranking")}>
          Show Ranking
        </button>
      </div>

      {/* Upload */}
      <div style={{ padding: "0 16px 12px" }}>
        <label className="upload-btn">
        📸 Upload Saree
        <input type="file" onChange={upload} hidden />
</label>

        {uploading && <span style={{ marginLeft: 10 }}>Uploading...</span>}
      </div>

      {/* Grid */}
      <SareeGrid>
  {sarees.map(s => (
    <SareeCard
      key={s._id}
      imageUrl={s.imageUrl}
      onLike={() => like(s._id)}
      /* ❌ NO onRemove here */
    />
  ))}
</SareeGrid>



    </>
  );
}
