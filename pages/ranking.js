import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import SareeGrid from "../components/SareeGrid";
import SareeCard from "../components/SareeCard";

export default function Ranking() {
  const [sarees, setSarees] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/sarees/ranking`)
      .then(r => r.json())
      .then(setSarees);
  }, []);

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
      <div style={{ padding: "12px 16px" }}>
        <button onClick={() => router.push("/")}>
          ← Back to Saree Page
        </button>
      </div>

      <h2 style={{ marginLeft: "16px" }}>Saree Ranking</h2>

      <SareeGrid>
        {sarees.map(s => (
          <SareeCard
            key={s._id}
            imageUrl={s.imageUrl}
            showLikes={true}
            likes={s.likes}
            onRemove={() => removeSaree(s._id)}  
          />
        ))}
      </SareeGrid>
    </>
  );
}
