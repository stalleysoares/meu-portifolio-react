import imgPerfil from '../assets/perfil.jpeg';

const Sobre = () => (
  <section id="sobre" className="glass-panel" style={{ marginBottom: '50px', padding: '40px', textAlign: 'center' }}>
    <img src={imgPerfil} alt="Perfil" style={{ width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover' }} />
    <h1>Olá, eu sou Stãlley S Paulino</h1>
    <p style={{ marginTop: '10px' }}>
      Sou Fisioterapeuta, mas sempre buscando avançar nos estudos! <br/>Estudante de Tecnologia em Sistemas para Internet, vejo o qual importante é essa área para agregar em tudo, busco conciliar responsabilidades e estudos, sempre com foco em alcançar novos objetivos e melhorar a cada dia.

    </p>
  </section>
);
export default Sobre;