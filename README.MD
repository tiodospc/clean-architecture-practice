# Clean Architecture Practice

Este repositório tem como objetivo **praticar e demonstrar conceitos fundamentais de engenharia de software**, comparando **uma arquitetura ruim (bad-arch)** com **uma arquitetura limpa e bem estruturada (good-arch)** aplicando princípios como:

- **Clean Architecture** - Separação em camadas com dependências apontando para dentro
- **SOLID** - Princípios de design orientado a objetos
- **Clean Code** - Código legível, testável e manutenível
- **Separation of Concerns** - Cada classe/módulo tem uma responsabilidade específica
- **Dependency Inversion** - Depender de abstrações, não de implementações concretas
- **DRY / KISS / YAGNI** - Princípios de simplicidade e reutilização

O foco não é apenas "funcionar", mas **mostrar decisões de design**, organização de código e evolução arquitetural.

---

## 📌 Contexto da aplicação

A aplicação é um **sistema simples de pedidos (Orders)** que demonstra:

### Funcionalidades Core:
- ✅ Validação de cliente
- ✅ Gestão de itens do pedido
- ✅ Cálculo do total com impostos
- ✅ Aplicação de descontos (Strategy Pattern)
- ✅ Persistência do pedido
- ✅ Envio de notificações
- ✅ Auditoria e logs

### Regras de Negócio:
- Pedidos acima de R$ 300 recebem 10% de desconto
- Clientes VIP recebem 15% de desconto
- Todos os pedidos devem ter pelo menos 1 item
- Notificação por email é obrigatória

O **mesmo problema** é implementado de duas formas diferentes para fins didáticos.

---

## 📂 Estrutura do projeto

```text
clean-architecture-practice/
│
├── bad-arch/                    # ❌ Arquitetura Ruim
│   ├── OrderService.ts          # God Class com todas as responsabilidades
│   └── index.ts                 # Ponto de entrada
│
├── good-arch/                   # ✅ Clean Architecture
│   ├── domain/                  # Camada de Domínio (Entities + Business Rules)
│   │   ├── entities/
│   │   │   ├── Order.ts
│   │   │   ├── OrderItem.ts
│   │   │   └── Customer.ts
│   │   ├── interfaces/          # Contratos/Abstrações
│   │   │   ├── OrderRepository.ts
│   │   │   ├── ProductRepository.ts
│   │   │   ├── NotificationService.ts
│   │   │   └── DiscountStrategy.ts
│   │   └── services/            # Domain Services
│   │       └── OrderDomainService.ts
│   ├── application/             # Camada de Aplicação (Use Cases)
│   │   └── usecases/
│   │       └── CreateOrderUseCase.ts
│   ├── infrastructure/          # Camada de Infraestrutura
│   │   ├── repositories/
│   │   │   ├── InMemoryOrderRepository.ts
│   │   │   └── InMemoryProductRepository.ts
│   │   ├── services/
│   │   │   └── EmailNotificationService.ts
│   │   └── strategies/
│   │       ├── PercentageDiscountStrategy.ts
│   │       └── VipDiscountStrategy.ts
│   └── presentation/            # Camada de Apresentação
│       └── controllers/
│           └── OrderController.ts
│
├── orders.json                  # Dados de exemplo
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔴 Bad Architecture (bad-arch)

### Problemas Identificados:

```typescript
// ❌ God Class - Uma classe fazendo tudo
class OrderService {
  createOrder(data: any) {
    // ❌ Validação misturada com lógica de negócio
    if (!data.custumerId) throw new Error('...')
    
    // ❌ Cálculo hardcoded
    let total = 0
    data.items.forEach(item => total += item.price * item.quantity)
    
    // ❌ Regra de desconto hardcoded
    if(total > 300) total -= total * 0.1
    
    // ❌ Persistência e notificação misturadas
    console.log("Salvando pedido no banco")
    console.log("Enviando email de confirmação")
  }
}
```

### Anti-Padrões:
- 🚫 **God Class** - Uma classe com muitas responsabilidades
- 🚫 **Tight Coupling** - Dependências diretas e hardcoded
- 🚫 **No Abstraction** - Sem interfaces ou contratos
- 🚫 **Mixed Concerns** - Validação, cálculo, persistência e notificação juntos
- 🚫 **Hard to Test** - Impossível testar isoladamente
- 🚫 **Hard to Extend** - Adicionar novos tipos de desconto requer modificar a classe

---

## 🟢 Good Architecture (good-arch)

### Princípios Aplicados:

#### 1. **Clean Architecture Layers**
```text
┌─────────────────────────────────────┐
│           Presentation              │ ← Controllers, DTOs
├─────────────────────────────────────┤
│           Application               │ ← Use Cases, Application Services
├─────────────────────────────────────┤
│             Domain                  │ ← Entities, Domain Services, Interfaces
├─────────────────────────────────────┤
│          Infrastructure             │ ← Repositories, External Services
└─────────────────────────────────────┘
```

#### 2. **SOLID Principles**

**Single Responsibility Principle (SRP)**
```typescript
// ✅ Cada classe tem uma única responsabilidade
class Order { /* Apenas dados e regras da entidade */ }
class OrderDomainService { /* Apenas lógica de domínio */ }
class CreateOrderUseCase { /* Apenas orquestração do caso de uso */ }
```

**Open/Closed Principle (OCP)**
```typescript
// ✅ Aberto para extensão, fechado para modificação
interface DiscountStrategy {
  apply(total: number): number;
}

class PercentageDiscountStrategy implements DiscountStrategy { /* ... */ }
class VipDiscountStrategy implements DiscountStrategy { /* ... */ }
```

**Liskov Substitution Principle (LSP)**
```typescript
// ✅ Qualquer implementação de DiscountStrategy pode ser substituída
const discount: DiscountStrategy = new VipDiscountStrategy();
// ou
const discount: DiscountStrategy = new PercentageDiscountStrategy();
```

**Interface Segregation Principle (ISP)**
```typescript
// ✅ Interfaces específicas e coesas
interface OrderRepository { /* Apenas operações de pedido */ }
interface ProductRepository { /* Apenas operações de produto */ }
interface NotificationService { /* Apenas notificações */ }
```

**Dependency Inversion Principle (DIP)**
```typescript
// ✅ Depende de abstrações, não de implementações
class CreateOrderUseCase {
  constructor(
    private orderRepo: OrderRepository,        // ← Interface
    private productRepo: ProductRepository,    // ← Interface
    private notificationService: NotificationService // ← Interface
  ) {}
}
```

#### 3. **Design Patterns Utilizados**

- **Strategy Pattern** - Para diferentes tipos de desconto
- **Repository Pattern** - Para abstração da persistência
- **Dependency Injection** - Para inversão de controle
- **Use Case Pattern** - Para casos de uso da aplicação

---

## 🚀 Como executar

### Pré-requisitos
```bash
node >= 18
npm >= 8
```

### Instalação
```bash
# Clone o repositório
git clone <repository-url>
cd clean-architecture-practice

# Instale as dependências
npm install
```

### Executando os exemplos

```bash
# Exemplo da arquitetura ruim
npx ts-node bad-arch/index.ts

# Exemplo da arquitetura limpa
npx ts-node good-arch/index.ts
```

### Executando testes
```bash
# Testes unitários
npm test

# Testes com coverage
npm run test:coverage
```

---

## 📊 Comparação dos Resultados

| Aspecto | Bad Architecture | Good Architecture |
|---------|------------------|-------------------|
| **Testabilidade** | ❌ Difícil de testar | ✅ Fácil de testar |
| **Manutenibilidade** | ❌ Difícil de manter | ✅ Fácil de manter |
| **Extensibilidade** | ❌ Difícil de estender | ✅ Fácil de estender |
| **Acoplamento** | ❌ Alto acoplamento | ✅ Baixo acoplamento |
| **Coesão** | ❌ Baixa coesão | ✅ Alta coesão |
| **Reutilização** | ❌ Difícil de reutilizar | ✅ Componentes reutilizáveis |
| **Complexidade** | ❌ Alta complexidade | ✅ Complexidade gerenciada |

---

## 🎯 Objetivos de Aprendizado

Ao estudar este projeto, você deve ser capaz de:

1. **Identificar** problemas em arquiteturas mal estruturadas
2. **Aplicar** princípios SOLID na prática
3. **Implementar** Clean Architecture em projetos TypeScript
4. **Utilizar** Design Patterns apropriados
5. **Escrever** código testável e manutenível
6. **Separar** responsabilidades adequadamente
7. **Inverter** dependências usando interfaces

---

## 📚 Conceitos Demonstrados

### Clean Architecture
- Separação em camadas
- Regra de dependência
- Independência de frameworks
- Testabilidade

### SOLID Principles
- Single Responsibility Principle
- Open/Closed Principle
- Liskov Substitution Principle
- Interface Segregation Principle
- Dependency Inversion Principle

### Design Patterns
- Strategy Pattern
- Repository Pattern
- Dependency Injection
- Use Case Pattern

### Clean Code
- Nomes expressivos
- Funções pequenas
- Comentários mínimos
- Formatação consistente

---

## 🔧 Tecnologias Utilizadas

- **TypeScript** - Linguagem principal
- **Node.js** - Runtime
- **Jest** - Framework de testes
- **ESLint** - Linting
- **Prettier** - Formatação de código

---

## 📖 Referências

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Clean Code - Robert C. Martin](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
- [Design Patterns - Gang of Four](https://en.wikipedia.org/wiki/Design_Patterns)

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.