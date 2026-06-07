// src/components/Layout/Layout.jsx
import { useState } from 'react';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Offcanvas from 'react-bootstrap/Offcanvas';

// 1. IMPORTA O SEU LOGO
import logoSistema from '../../assets/logo_2.png';

// ========= IMPORTS DAS SUAS PÁGINAS ==========
import Dashboard from '../../pages/Dashboard/Dashboard';
import Projetos from '../../pages/Projects/Projetos';
import Tarefas from '../../pages/Tasks/Tarefas';
import Usuarios from '../../pages/Users/Usuarios';

function Layout() {
    // Guarda qual aba está ativa no conteúdo
    const [abaAtiva, setAbaAtiva] = useState('home');
    
    // Estado para controlar o fechamento automático no celular
    const [showOffcanvas, setShowOffcanvas] = useState(false);

    const navegarPara = (chaveAba) => {
        setAbaAtiva(chaveAba);
        setShowOffcanvas(false); // Fecha o menu lateral se estiver no celular
    };

    return (
        <div className='container'>
            {/* Navbar do Bootstrap:
              'expand="lg"' significa: telas GRANDES mostram o menu horizontal.
              Telas MENORES que 'lg' escondem o menu e mostram o hambúrguer.
            */}
            <Navbar expand="lg" className="bg-light border-bottom p-3" expanded={showOffcanvas} onToggle={setShowOffcanvas}>
                <Container fluid className="d-flex align-items-center justify-content-between">
                    
                    <div className="d-flex align-items-center">
                        {/* O botão hambúrguer clássico do Bootstrap (só aparece no celular) */}
                        <Navbar.Toggle aria-controls="menu-responsivo-sgp" className="me-3" />
                        
                        {/* Seu Logo sempre visível */}
                        <Navbar.Brand href="#home" className="p-0 m-0 d-flex align-items-center">
                            <img 
                                src={logoSistema} 
                                alt="Logo SGP" 
                                style={{ height: '40px', width: 'auto' }} 
                            />
                        </Navbar.Brand>
                    </div>

                    {/* Nome do sistema no canto direito (esconde no celular para não amassar) */}
                    {/* <span className="text-secondary fw-bold d-none d-lg-inline">SGP - Gestão</span> */}

                    {/* O conteúdo que vai se transformar. 
                      No PC vira os links normais, no celular vira o Offcanvas lateral.
                    */}
                    <Navbar.Offcanvas 
                        id="menu-responsivo-sgp" 
                        aria-labelledby="titulo-menu"
                        placement="start"
                    >
                        <Offcanvas.Header closeButton className="border-bottom">
                            <Offcanvas.Title id="titulo-menu" className="fw-bold">
                                Menu SGP
                            </Offcanvas.Title>
                        </Offcanvas.Header>
                        
                        <Offcanvas.Body className="p-lg-0" >
                            {/* 'variant="tabs"' no PC cria o visual de abas que você tinha.
                              No celular, ele se ajusta verticalmente.
                            */}
                            <Nav 
                                variant="tabs" 
                                className="flex-column flex-lg-row border-bottom-0 gap-1 gap-lg-0"
                                activeKey={abaAtiva}
                            >
                                <Nav.Item >
                                    <Nav.Link 
                                        eventKey="home" 
                                        onClick={() => navegarPara('home')}
                                        className="p-3 py-lg-2 px-lg-3 text-dark text-center"
                                    >
                                        📊 Dashboard
                                    </Nav.Link>
                                </Nav.Item>
                                
                                <Nav.Item >
                                    <Nav.Link 
                                        eventKey="projetos" 
                                        onClick={() => navegarPara('projetos')}
                                        className="p-3 py-lg-2 px-lg-3 text-dark text-center"
                                    >
                                        Projetos
                                    </Nav.Link>
                                </Nav.Item>
                                
                                <Nav.Item >
                                    <Nav.Link 
                                        eventKey="tarefas" 
                                        onClick={() => navegarPara('tarefas')}
                                        className="p-3 py-lg-2 px-lg-3 text-dark text-center"
                                    >
                                         Tarefas
                                    </Nav.Link>
                                </Nav.Item>
                                
                                <Nav.Item >
                                    <Nav.Link 
                                        eventKey="usuarios" 
                                        onClick={() => navegarPara('usuarios')}
                                        className="p-3 py-lg-2 px-lg-3 text-dark text-center"
                                    >
                                         Usuários
                                    </Nav.Link>
                                </Nav.Item>
                            </Nav>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>

                </Container>
            </Navbar>

            {/* ÁREA DE CONTEÚDO: Onde as páginas são renderizadas */}
            <div className="container jeff mt-4">
                <div className="conteudo-aba">
                    {abaAtiva === 'home' && <Dashboard />}
                    {abaAtiva === 'projetos' && <Projetos />}
                    {abaAtiva === 'tarefas' && <Tarefas />}
                    {abaAtiva === 'usuarios' && <Usuarios />}
                </div>
            </div>
        </div>
    );
}

export default Layout;