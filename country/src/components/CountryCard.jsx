function CountryCard({ country }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center"
      }}
    >
      <img
        src={country.flags.png}
        alt={country.name.common}
        style={{ width: "100%", height: "120px", objectFit: "cover" }}
      />

      <h3>{country.name.common}</h3>

      <p>
        <strong>Capital:</strong> {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Population:</strong> {country.population.toLocaleString()}
      </p>

      <p>
        <strong>Region:</strong> {country.region}
      </p>
    </div>
  );
}

export default CountryCard;