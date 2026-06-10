create table plano (
  idplano bigserial primary key,
  nome varchar(50) not null,
  valor numeric(10,2) not null,
  duracaomeses integer not null
);

create table assinatura (
  idassinatura bigserial primary key,
  nomecliente varchar(100) not null,
  datainicio date not null,
  datafim date not null,
  status varchar(20) not null,
  idplano bigint not null,
  constraint fk_plano foreign key (idplano) references plano(idplano)
);

insert into plano (nome, valor, duracaomeses) values
('KING', 69.90, 20),
('Premium', 49.90, 12),
('Básico', 19.90, 6),
--Os dois de baixo para teste de exclusão
('plano editar', 29.90, 3),
('plano excluir', 9.90, 1);

select * from plano;

insert into assinatura (nomecliente, datainicio, datafim, status, idplano) values 
('Cliente Expirado', '2024-05-01', '2025-05-01', 'EXPIRADA', 1),
('Cliente Vencido Status Ativo', '2025-01-01', '2026-01-01', 'ATIVA', 2);

select * from assinatura;