import { useState } from 'react'; // 👈 Importamos o controlador de estado
import Nav from 'react-bootstrap/Nav';
import Usuario from './pages/Users/Usuario'; // 👈 Importamos o componente do usuário que você já tem
import Projeto from './Projeto';
import Tarefa from './Tarefa';
import Dashboard from './Dashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

// ========= MEU==========

import './components/Layout/Layout.css';

function Menu() {
    // Guarda qual aba está ativa. Começa na 'home' (Dashboard)
    const [abaAtiva, setAbaAtiva] = useState('home');

    return (
        <div className='container jeff mt-4'>
            {/* O onSelect gerencia o clique em cada aba automaticamente */}
            <Nav variant="tabs" defaultActiveKey="home" onSelect={(selectedKey) => setAbaAtiva(selectedKey)}>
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

            {/* AREA DE CONTEÚDO: Aqui a mágica acontece */}
            <div className="conteudo-aba mt-4">
                {abaAtiva === 'home' && <Dashboard />}
                {abaAtiva === 'projetos' && <Projeto />}
                {abaAtiva === 'tarefas' && <Tarefa />}
                
                {/* Se a aba ativa for 'usuarios', ele carrega o formulário abaixo */}
                {abaAtiva === 'usuarios' && <Usuario />}
            </div>
        </div>
    );
}

export default Menu;