import imgProjeto from '../assets/projeto.png';

const Projetos = () => {
  const data = [
    { img: imgProjeto, titulo: 'Meu Portfólio', link: '#' },
    { img: imgProjeto, titulo: 'Meu Portfólio React', link: '#' }
  ];

  return (
    <section id="projetos">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Meus Projetos</h2>
      <div className="cards-wrapper">
        {data.map((item, index) => (
          <div key={index} className="glass-panel p-card">
            <img src={item.img} alt={item.titulo} />
            <h3>{item.titulo}</h3>
            <a href={item.link}>Ver GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projetos;