// src/components/Layout/Layout.jsx
import { useState } from 'react';
import Nav from 'react-bootstrap/Nav';
import 'bootstrap/dist/css/bootstrap.min.css';


// 1. IMPORTA O SEU LOGO AQUI EM CIMA
import logoSistema from '../../assets/logo_2.png';

// ========= IMPORTS DAS SUAS PÁGINAS ==========
import Dashboard from '../../pages/Dashboard/Dashboard';
import Projetos from '../../pages/Projects/Projetos';
import Tarefas from '../../pages/Tasks/Tarefas';
import Usuarios from '../../pages/Users/Usuarios';

function Layout() {
    // Guarda qual aba está ativa. Começa na 'home' (Dashboard)
    const [abaAtiva, setAbaAtiva] = useState('home');

    return (
        <div>
            <div className='container jeff mt-4'>


                {/* O LOGO ANTES DO MENU */}
                <div className="me-4"> {/* 'me-4' joga o menu um pouquinho para a direita */}
                    <img
                    className='logo'
                        src={logoSistema}
                        alt="Logo SGP"
                        style={{ height: '40px', width: 'auto' }} // Altura de 40px combina bem com o tamanho das abas
                    />
                </div>

                {/* ESTA DIV É A CHAVE: 'd-flex' coloca tudo na mesma linha.
                  'align-items-center' alinha o logo e o menu verticalmente.
                  'mb-4 border-bottom pb-2' cria um espaçamento e uma linha discreta embaixo.
                */}
                <div className="d-flex align-items-center mb-4 border-bottom pb-2">


                    {/* O Menu em abas do Bootstrap ocupando o resto da linha */}
                    <Nav variant="tabs" defaultActiveKey="home" onSelect={(selectedKey) => setAbaAtiva(selectedKey)} className="flex-grow-1">
                        <Nav.Item>
                            <Nav.Link eventKey="home">Dashboard</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link eventKey="projetos">Projetos</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link eventKey="tarefas">Tarefas</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link eventKey="usuarios">Usuários</Nav.Link>
                        </Nav.Item>
                    </Nav>

                </div>

                {/* ÁREA DE CONTEÚDO: Renderiza a página dependendo da aba ativa */}
                <div className="conteudo-aba mt-4">
                    {abaAtiva === 'home' && <Dashboard />}
                    {abaAtiva === 'projetos' && <Projetos />}
                    {abaAtiva === 'tarefas' && <Tarefas />}
                    {abaAtiva === 'usuarios' && <Usuarios />}
                </div>
            </div>
        </div>
    );
}

export default Layout; // Exportando como Layout para o seu App.jsx achar