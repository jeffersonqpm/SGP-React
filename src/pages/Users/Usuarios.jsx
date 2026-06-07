// src/pages/Users/Usuarios.jsx
import React from 'react';
import Table from 'react-bootstrap/Table';

// Importamos a lógica que acabamos de separar
import { useUsuario } from './useUsuario';

function Usuarios() {
    // Puxamos tudo o que precisamos de dentro do nosso script separado
    const {
        formData,
        listaUsuarios,
        idEmEdicao,
        handleChange,
        handleSalvar,
        handleEditar,
        handleExcluir,
        handleCancelar
    } = useUsuario();

    return (
        <div>
            <div className="card p-4 shadow-sm mb-4">
                <h3 className="mb-4 text-primary">
                    {idEmEdicao ? 'Alterar Cadastro do Usuário' : 'Cadastro de Usuário'}
                </h3>

                <form onSubmit={handleSalvar}>
                    <div className="mb-3">
                        <label className="form-label">Nome Completo <span className='obrgatorio'>*</span></label>
                        <input
                            type="text"
                            name="nome"
                            value={formData.nome}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Ex: Digite o nome do usuário"
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">CPF <span className='obrgatorio'>*</span></label>
                            <input
                                type="number"
                                name="cpf"
                                value={formData.cpf}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Apenas números"
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Data de nascimento <span className='obrgatorio'>*</span></label>
                            <input
                                type="date"
                                name="dataNascimento"
                                value={formData.dataNascimento}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">E-mail<span className='obrgatorio'> *</span></label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="nome@exemplo.com"
                            required
                        />
                    </div>

                    <div className='row'>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Status<span className='obrgatorio'> *</span></label>
                            <select
                                name="statusUsuario"
                                id="statusUsuario"
                                value={formData.statusUsuario}
                                onChange={handleChange}
                                className="form-control"
                            >
                                <option value="#">Selecione</option>
                                <option value="ATIVO">Ativo</option>
                                <option value="INATIVO">Inativo</option>
                                <option value="BLOQUEADO">Bloqueado</option>
                            </select>
                        </div>

                        <div className='col-md-6 mb-3'>
                            <label className="form-label" htmlFor="senha">Senha<span className='obrgatorio'>*</span></label>
                            <input
                                type="password"
                                name="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                className='form-control'
                                required
                            />
                        </div>
                    </div>

                    <div className="mt-3">
                        <button type="submit" className={`btn me-2 ${idEmEdicao ? 'btn-warning' : 'btn-primary'}`}>
                            {idEmEdicao ? 'Salvar Alterações' : 'Salvar Usuário'}
                        </button>
                        <button type="button" onClick={handleCancelar} className="btn btn-danger">
                            {idEmEdicao ? 'Voltar/Cancelar' : 'Cancelar'}
                        </button>
                    </div>
                </form>
            </div>

            <h4 className="mb-3 text-secondary">Usuários Cadastrados</h4>
            <Table responsive striped bordered hover className="align-middle">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Data de Nascimento</th>
                        <th>E-mail</th>
                        <th>Status</th>
                        <th className="text-center" style={{ width: '180px' }}>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {listaUsuarios.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="text-center text-muted py-3">
                                Nenhum usuário cadastrado ainda.
                            </td>
                        </tr>
                    ) : (
                        listaUsuarios.map((user) => (
                            <tr key={user.id}>
                                <td>{user.nome}</td>
                                <td>{user.cpf}</td>
                                <td>{user.dataNascimento}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`badge ${
                                        user.statusUsuario === 'ATIVO' ? 'bg-success' : 
                                        user.statusUsuario === 'INATIVO' ? 'bg-secondary' : 'bg-danger'
                                    }`}>
                                        {user.statusUsuario}
                                    </span>
                                </td>
                                <td className="text-nowrap text-center">
                                    <div className="d-flex justify-content-center gap-2">
                                        <button 
                                            onClick={() => handleEditar(user)} 
                                            className="btn btn-sm btn-warning"
                                        >
                                            Editar
                                        </button>
                                        <button 
                                            onClick={() => handleExcluir(user.id)} 
                                            className="btn btn-sm btn-danger"
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>
        </div>
    );
}

export default Usuarios;