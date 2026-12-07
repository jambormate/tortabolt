import { useEffect, useState } from "react";

function CakeList() {
  type CakeType = "chocolate" | "strawberry" | "drummer";

  interface Cake {
    id: number;
    name: string;
    price: number;
    meret: number;
    fajta: CakeType;
    lactoseFree: boolean;
  }
  const API = "http://localhost:3000/cakes";

  const [cakes, setCakes] = useState<Cake[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adatLekeres = async () => {
      try {
        const response = await fetch(API);
        if (!response.ok) {
          throw new Error("Hiba történt az adatok lekérdezésekor!");
        }
        const data: Cake[] = await response.json();
        setCakes(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Ismeretlen hiba");
      } finally {
        setLoading(false);
      }
    };
    adatLekeres();
  }, []);

  if (error) {
    return (
      <>
        <p>{error}</p>
      </>
    );
  }

  if (loading) {
    return (
      <>
        <p>Folyamatban van az adatok betöltése</p>
      </>
    );
  }

  return (
    <>
      <h2>Sütemények listája</h2>

      {cakes.length === 0 ? (
        <p>Nincs a listában torta</p>
      ) : (
        cakes.map((cake) => <p>{cake.name}</p>)
      )}
    </>
  );
}

export default CakeList;
