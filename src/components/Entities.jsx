const Entities = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <p className="text-center">Cargando países...</p>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
      {data.map((item, index) => {
        const { name, flags } = item;
        return (
          <div className="col" key={index}>
            <div className="card shadow-sm">
              <img src={flags?.png} alt={name.common} className="card-img" />
              <div className="card-body text-center">
                <h5 className="card-title">{name.common}</h5>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Entities;