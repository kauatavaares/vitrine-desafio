
BACKEND DA VITRINE..........

 OQ EU UTILIZEI:
- Python: Linguagem base.
- Django: Framework.
- Django Rest Framework (DRF): Para criação da API RESTful.
- Django CORS Headers: Para permitir conexão com o React.
- SQLite3: Banco de dados (padrão do Django).

 OQ FOI FEITO?

 1. Modelagem de Dados (`models.py`)
Criei a estrutura da tabela de produtos no banco de dados.
Entidade: `Produto`
Campos:
  - `nome`: Texto 
  - `preco`: Decimal 
  - `imagem`: Arquivo 

 2. Painel Administrativo (`admin.py`)
Registrei o modelo `Produto` no painel do Django, que permite cadrastar, editar e excluir.


 3. Tradução de Dados (`serializers.py`)
Configurei o Serializer usando o Django Rest Framework.
Que ele converte os objetos de python para JSON para o front

 4. Lógica da API (`views.py`)
Criei as Views que definem como a API responde.
 Utilizei `generics.ListCreateAPIView` para permitir:
 Listar todos os produtos.
 Criar novos produtos via API.

 5. Rotas (`urls.py`)
Defini os endereços de acesso.
 A principal rota é: `http://127.0.0.1:8000/api/products/`

 6. Configurações e Segurança (`settings.py`)
Adicionei `rest_framework`, `corsheaders` e o app `vitrine`.
Configurei o `CORS_ALLOWED_ORIGINS` para aceitar requisições do Frontend (`localhost:5173`), garantindo segurança.
Configurei `MEDIA_URL` e `MEDIA_ROOT` para que o Django saiba onde salvar e como servir as fotos enviadas.


COMO RODAR O BACKEND...
VC VAI ENTRAR NO MODO VITUAL COM O COMANDO
.\venv\Scripts\activate

http.../admin = cadrastar 