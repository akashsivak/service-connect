import ProviderCard from "./ProviderCard";
import "./TopServiceProviders.css";

const providers = [
  { id: 1, name: "Sonja" },
  { id: 2, name: "Jensen" },
  { id: 3, name: "Victoria" },
  { id: 4, name: "Castaldo" },
];

function TopServiceProviders() {
  return (

    <>
      <div className="wrapper">
       <div className="providers-container">
      <div className="providers-header">
  <h3>Top Service Providers</h3>

  <div className="see-all">
    <span>SEE ALL</span>
    <span className="arrow">&gt;</span>
  </div>
</div>

      <div className="providers-row">
        {providers.map((provider) => (
          <ProviderCard key={provider.id} name={provider.name} />
        ))}
      </div>
    </div>
      </div>
     
    </>
   
  );
}

export default TopServiceProviders;
