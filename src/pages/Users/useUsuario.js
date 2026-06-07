// src/pages/Users/useUsuario.js
import { useState } from 'react';

export function useUsuario() {
    // Estado para o formulário
    const [formData, setFormData] = useState({
        nome: '',
        cpf: '',
        dataNascimento: '',
        email: '',
        statusUsuario: '#',
        senha: ''
    });

    // Estado para controlar se estamos editando
    const [idEmEdicao, setIdEmEdicao] = useState(null);

    // Estado para a lista de usuários cadastrados
    const [listaUsuarios, setListaUsuarios] = useState(() => {
        const dadosLocais = localStorage.getItem('listaUsuarios');
        return dadosLocais ? JSON.parse(dadosLocais) : [];
    });

    // Atualiza os campos ao digitar
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Salvar Cadastro / Edição
    const handleSalvar = (e) => {
        e.preventDefault();

        if (formData.statusUsuario === '#') {
            alert('Por favor, selecione um status válido!');
            return;
        }

        let listaAtualizada;

        if (idEmEdicao) {
            listaAtualizada = listaUsuarios.map((user) => 
                user.id === idEmEdicao ? { ...formData, id: idEmEdicao } : user
            );
            alert('Usuário atualizado com sucesso! 🔄');
            setIdEmEdicao(null);
        } else {
            const novoUsuario = { ...formData, id: Date.now() };
            listaAtualizada = [...listaUsuarios, novoUsuario];
            alert('Usuário cadastrado com sucesso! 🎉');
        }

        setListaUsuarios(listaAtualizada);
        localStorage.setItem('listaUsuarios', JSON.stringify(listaAtualizada));
        limparFormulario();
    };

    // Função para o botão EDITAR
    const handleEditar = (user) => {
        setIdEmEdicao(user.id);
        setFormData({
            nome: user.nome,
            cpf: user.cpf,
            dataNascimento: user.dataNascimento,
            email: user.email,
            statusUsuario: user.statusUsuario,
            senha: user.senha || ''
        });
    };

    // Função para o botão EXCLUIR
    const handleExcluir = (idParaDeletar) => {
        if (window.confirm('Tem certeza que deseja excluir este usuário?')) {
            const listaFiltrada = listaUsuarios.filter(user => user.id !== idParaDeletar);
            setListaUsuarios(listaFiltrada);
            localStorage.setItem('listaUsuarios', JSON.stringify(listaFiltrada));
        }
    };

    const limparFormulario = () => {
        setFormData({
            nome: '',
            cpf: '',
            dataNascimento: '',
            email: '',
            statusUsuario: '#',
            senha: ''
        });
        setIdEmEdicao(null);
    };

    const handleCancelar = (e) => {
        e.preventDefault();
        limparFormulario();
    };

    // 🔑 O SEGREDO: Exportamos os estados e funções que o HTML vai precisar usar
    return {
        formData,
        listaUsuarios,
        idEmEdicao,
        handleChange,
        handleSalvar,
        handleEditar,
        handleExcluir,
        handleCancelar
    };

    // ========================================

    
}

