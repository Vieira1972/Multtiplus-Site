// Páginas de serviço do site (/servicos/...). Textos baseados no Oráculo Multtiplus:
// sem preços, sem prazos prometidos, sem números ou cases inventados, "parceira Odoo"
// (sem selo Silver). Para mudar um texto, edite aqui nos três idiomas.
import type { Locale } from '../i18n/I18nContext';

export type ServiceSlug = 'erp-odoo' | 'desenvolvimento-sob-medida' | 'ia-e-dados' | 'cloud-e-infraestrutura' | 'consultoria';

type Item = { title: string; description: string };

type ServiceText = {
    nav: string;
    kicker: string;
    title: string;
    intro: string;
    items: Item[];
};

type Common = {
    whatWeDo: string;
    whyTitle: string;
    why: string[];
    howTitle: string;
    how: string[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    othersTitle: string;
    footerTitle: string;
};

export const SERVICE_SLUGS: ServiceSlug[] = [
    'erp-odoo',
    'desenvolvimento-sob-medida',
    'ia-e-dados',
    'cloud-e-infraestrutura',
    // 'consultoria' saiu do rodapé e das páginas (23/12/2026): o tema está nos cards de
    // serviços sob demanda. Os textos abaixo ficam guardados; o endereço antigo redireciona.
];

export const servicePath = (slug: ServiceSlug) => `/servicos/${slug}`;

// Título e descrição para o Google e para a pré-visualização de links (em português).
export const SERVICE_META: Record<ServiceSlug, { title: string; description: string }> = {
    'erp-odoo': {
        title: 'Implantação do ERP Odoo | Multtiplus, parceira Odoo',
        description:
            'Venda de licenças, implantação, customização e suporte do ERP Odoo, com localização brasileira, NF-e e NFS-e. Agentes de IA aceleram e consultores certificados revisam.',
    },
    'desenvolvimento-sob-medida': {
        title: 'Desenvolvimento de sistemas sob medida | Multtiplus',
        description:
            'Aplicações e integrações sob medida em Python, Java, .NET e Oracle APEX, ligadas ao ERP e aos sistemas que sua empresa já usa, com especificação, testes e documentação.',
    },
    'ia-e-dados': {
        title: 'IA e dados para empresas: agentes e projetos LLM | Multtiplus',
        description:
            'Agentes de IA, assistentes que conversam com os dados da empresa e projetos LLM em alto volume, com segurança, aprovação humana e LGPD.',
    },
    'cloud-e-infraestrutura': {
        title: 'Cloud, infraestrutura e bancos de dados | Multtiplus',
        description:
            'Planejamento, migração e operação de ambientes na AWS, Azure, GCP e Oracle, e administração de bancos de dados com backup, segurança e monitoramento.',
    },
    consultoria: {
        title: 'Consultoria em processos, projetos e treinamentos | Multtiplus',
        description:
            'Engenharia de processos com BPMN, mineração de processos, gestão de projetos complexos, treinamentos e profissionais alocados (body shop e outsourcing).',
    },
};

const pt: { common: Common; pages: Record<ServiceSlug, ServiceText> } = {
    common: {
        whatWeDo: 'O que fazemos',
        whyTitle: 'Por que a Multtiplus',
        why: [
            'Integradora de TI desde 2017, com atuação no Brasil, na Argentina e em Angola.',
            'Profissionais certificados: Odoo (v18 e v19), PCPP do Python Institute e métodos ágeis.',
            'Segurança e LGPD no contrato: acesso criptografado, ambientes isolados por cliente e termo de confidencialidade assinado por cada consultor.',
        ],
        howTitle: 'Como você pode contratar',
        how: ['Projeto fechado', 'Pacote de horas', 'Alocação de profissionais', 'Treinamento'],
        ctaTitle: 'Vamos conversar sobre o seu caso?',
        ctaText: 'Uma conversa de 30 minutos com um especialista, para entender o que você precisa e o melhor caminho.',
        ctaButton: 'Fale conosco',
        othersTitle: 'Outros serviços',
        footerTitle: 'Serviços',
    },
    pages: {
        'erp-odoo': {
            nav: 'ERP Odoo',
            kicker: 'Parceira Odoo',
            title: 'Implantação do ERP Odoo',
            intro: 'Vendemos licenças, implantamos, customizamos e damos suporte ao Odoo. Agentes de IA aceleram a configuração e consultores certificados revisam cada passo: nada vai para produção sem aprovação humana.',
            items: [
                { title: 'Implantação', description: 'Configuração dos aplicativos do Odoo para o seu processo, com pacotes por volume de horas, do mais simples ao projeto com consultor dedicado.' },
                { title: 'Localização brasileira', description: 'Impostos, NF-e e NFS-e com a integração da Avalara, configurados e testados antes de entrar em produção.' },
                { title: 'Customização e integrações', description: 'Módulos, relatórios, fluxos e integrações em Python, para o Odoo seguir exatamente o jeito que sua empresa trabalha.' },
                { title: 'Suporte', description: 'Atendimento a empresas que já usam o Odoo e precisam de ajustes, novas funcionalidades ou ajuda no dia a dia.' },
            ],
        },
        'desenvolvimento-sob-medida': {
            nav: 'Desenvolvimento sob medida',
            kicker: 'Sistemas sob medida',
            title: 'Desenvolvimento de sistemas sob medida',
            intro: 'Quando nenhum sistema pronto resolve, desenvolvemos a aplicação na tecnologia que já faz parte do seu ambiente, ligada ao ERP e aos sistemas que sua empresa já usa.',
            items: [
                { title: 'Aplicações do zero', description: 'Do levantamento à entrega, com especificação, critérios de aceite, testes e documentação.' },
                { title: 'Integrações', description: 'Sistemas que conversam entre si: ERP, e-commerce, bancos, governo e ferramentas internas.' },
                { title: 'Tecnologias', description: 'Python e Odoo, Java, Oracle APEX e .NET.' },
                { title: 'Evolução de sistemas', description: 'Manutenção e novas funcionalidades em sistemas que sua empresa já tem.' },
            ],
        },
        'ia-e-dados': {
            nav: 'IA e dados',
            kicker: 'Inteligência artificial',
            title: 'IA e dados para empresas',
            intro: 'Construímos agentes de IA e assistentes que leem documentos, consultam os dados da empresa e respondem em linguagem natural, com segurança, LGPD e aprovação humana onde importa.',
            items: [
                { title: 'Agentes de IA', description: 'Agentes que executam tarefas do dia a dia, como qualificar contatos ou preparar documentos, sempre com revisão de uma pessoa.' },
                { title: 'Projetos LLM', description: 'Assistentes treinados no contexto da sua empresa, para responder perguntas e apoiar as equipes.' },
                { title: 'Conversa com dados', description: 'Consultas em linguagem natural sobre grandes volumes de dados, sem depender de relatórios prontos.' },
                { title: 'Mineração de dados', description: 'Organização e análise de dados para encontrar padrões e apoiar decisões.' },
            ],
        },
        'cloud-e-infraestrutura': {
            nav: 'Cloud e infraestrutura',
            kicker: 'Cloud e bancos de dados',
            title: 'Cloud, infraestrutura e bancos de dados',
            intro: 'Planejamos, migramos e operamos ambientes na nuvem e cuidamos dos bancos de dados, com foco em segurança, disponibilidade e custo acompanhado.',
            items: [
                { title: 'Nuvem', description: 'Ambientes na AWS, Microsoft Azure, Google Cloud e Oracle, do planejamento à operação.' },
                { title: 'Migração', description: 'Mudança de servidores locais para a nuvem, com plano, testes e volta atrás definida.' },
                { title: 'Bancos de dados', description: 'Desempenho, backup, segurança, atualizações e monitoramento, para manter os sistemas estáveis.' },
                { title: 'Segurança', description: 'Acesso criptografado, ambientes isolados e práticas alinhadas à LGPD.' },
            ],
        },
        consultoria: {
            nav: 'Consultoria',
            kicker: 'Processos, projetos e pessoas',
            title: 'Consultoria em processos, projetos e treinamentos',
            intro: 'Antes de automatizar, entendemos como o trabalho acontece. Mapeamos processos, coordenamos projetos complexos, treinamos equipes e alocamos profissionais no seu time.',
            items: [
                { title: 'Engenharia de processos', description: 'Mapeamento com BPMN e mineração de processos para achar gargalos e redesenhar áreas.' },
                { title: 'Gestão de projetos complexos', description: 'Iniciativas com muitas áreas, fornecedores e prazos, com práticas ágeis, governança e rastreabilidade.' },
                { title: 'Treinamentos', description: 'Turmas sob medida em tecnologia e negócios, presenciais ou online.' },
                { title: 'Profissionais alocados', description: 'Especialistas no seu time (body shop) ou assumindo uma frente inteira, com entregas e indicadores combinados (outsourcing).' },
            ],
        },
    },
};

const en: typeof pt = {
    common: {
        whatWeDo: 'What we do',
        whyTitle: 'Why Multtiplus',
        why: [
            'IT integrator since 2017, working in Brazil, Argentina and Angola.',
            'Certified professionals: Odoo (v18 and v19), Python Institute PCPP and agile methods.',
            'Security and data protection in the contract: encrypted access, isolated environments per client and a confidentiality agreement signed by each consultant.',
        ],
        howTitle: 'How you can hire us',
        how: ['Fixed-scope project', 'Hour packages', 'Staff allocation', 'Training'],
        ctaTitle: 'Shall we talk about your case?',
        ctaText: 'A 30-minute conversation with a specialist to understand what you need and the best way forward.',
        ctaButton: 'Contact us',
        othersTitle: 'Other services',
        footerTitle: 'Services',
    },
    pages: {
        'erp-odoo': {
            nav: 'Odoo ERP',
            kicker: 'Odoo partner',
            title: 'Odoo ERP implementation',
            intro: 'We sell licenses, implement, customize and support Odoo. AI agents speed up configuration and certified consultants review every step: nothing goes live without human approval.',
            items: [
                { title: 'Implementation', description: 'Odoo apps configured for your process, with packages by number of hours, from simple setups to projects with a dedicated consultant.' },
                { title: 'Brazilian localization', description: 'Taxes, NF-e and NFS-e through the Avalara integration, configured and tested before going live.' },
                { title: 'Customization and integrations', description: 'Modules, reports, workflows and integrations in Python, so Odoo follows exactly the way your company works.' },
                { title: 'Support', description: 'Help for companies that already use Odoo and need adjustments, new features or day-to-day assistance.' },
            ],
        },
        'desenvolvimento-sob-medida': {
            nav: 'Custom development',
            kicker: 'Custom software',
            title: 'Custom software development',
            intro: 'When no off-the-shelf system fits, we build the application in the technology already in your environment, connected to the ERP and systems your company uses.',
            items: [
                { title: 'Applications from scratch', description: 'From requirements to delivery, with specification, acceptance criteria, tests and documentation.' },
                { title: 'Integrations', description: 'Systems that talk to each other: ERP, e-commerce, banks, government and internal tools.' },
                { title: 'Technologies', description: 'Python and Odoo, Java, Oracle APEX and .NET.' },
                { title: 'System evolution', description: 'Maintenance and new features for systems your company already has.' },
            ],
        },
        'ia-e-dados': {
            nav: 'AI and data',
            kicker: 'Artificial intelligence',
            title: 'AI and data for companies',
            intro: 'We build AI agents and assistants that read documents, query company data and answer in natural language, with security, data protection and human approval where it matters.',
            items: [
                { title: 'AI agents', description: 'Agents that handle everyday tasks, such as qualifying contacts or preparing documents, always reviewed by a person.' },
                { title: 'LLM projects', description: 'Assistants grounded in your company context to answer questions and support your teams.' },
                { title: 'Talk to your data', description: 'Natural-language queries over large data volumes, without depending on ready-made reports.' },
                { title: 'Data mining', description: 'Organizing and analyzing data to find patterns and support decisions.' },
            ],
        },
        'cloud-e-infraestrutura': {
            nav: 'Cloud and infrastructure',
            kicker: 'Cloud and databases',
            title: 'Cloud, infrastructure and databases',
            intro: 'We plan, migrate and run cloud environments and take care of your databases, focused on security, availability and tracked costs.',
            items: [
                { title: 'Cloud', description: 'Environments on AWS, Microsoft Azure, Google Cloud and Oracle, from planning to operation.' },
                { title: 'Migration', description: 'Moving on-premise servers to the cloud, with a plan, tests and a defined rollback.' },
                { title: 'Databases', description: 'Performance, backup, security, updates and monitoring to keep systems stable.' },
                { title: 'Security', description: 'Encrypted access, isolated environments and practices aligned with data protection laws.' },
            ],
        },
        consultoria: {
            nav: 'Consulting',
            kicker: 'Processes, projects and people',
            title: 'Process, project and training consulting',
            intro: 'Before automating, we understand how work really happens. We map processes, run complex projects, train teams and allocate professionals to your team.',
            items: [
                { title: 'Process engineering', description: 'BPMN mapping and process mining to find bottlenecks and redesign areas.' },
                { title: 'Complex project management', description: 'Initiatives with many areas, vendors and deadlines, with agile practices, governance and traceability.' },
                { title: 'Training', description: 'Tailored technology and business classes, in person or online.' },
                { title: 'Allocated professionals', description: 'Specialists in your team (body shop) or taking over a whole front, with agreed deliverables and indicators (outsourcing).' },
            ],
        },
    },
};

const es: typeof pt = {
    common: {
        whatWeDo: 'Qué hacemos',
        whyTitle: 'Por qué Multtiplus',
        why: [
            'Integradora de TI desde 2017, con actuación en Brasil, Argentina y Angola.',
            'Profesionales certificados: Odoo (v18 y v19), PCPP del Python Institute y métodos ágiles.',
            'Seguridad y protección de datos en el contrato: acceso cifrado, ambientes aislados por cliente y acuerdo de confidencialidad firmado por cada consultor.',
        ],
        howTitle: 'Cómo puede contratarnos',
        how: ['Proyecto cerrado', 'Paquete de horas', 'Asignación de profesionales', 'Capacitación'],
        ctaTitle: '¿Conversamos sobre su caso?',
        ctaText: 'Una conversación de 30 minutos con un especialista para entender lo que necesita y el mejor camino.',
        ctaButton: 'Contáctenos',
        othersTitle: 'Otros servicios',
        footerTitle: 'Servicios',
    },
    pages: {
        'erp-odoo': {
            nav: 'ERP Odoo',
            kicker: 'Partner de Odoo',
            title: 'Implementación del ERP Odoo',
            intro: 'Vendemos licencias, implementamos, personalizamos y damos soporte a Odoo. Agentes de IA aceleran la configuración y consultores certificados revisan cada paso: nada pasa a producción sin aprobación humana.',
            items: [
                { title: 'Implementación', description: 'Configuración de las aplicaciones de Odoo para su proceso, con paquetes por volumen de horas, desde lo más simple hasta proyectos con consultor dedicado.' },
                { title: 'Localización brasileña', description: 'Impuestos, NF-e y NFS-e con la integración de Avalara, configurados y probados antes de producción.' },
                { title: 'Personalización e integraciones', description: 'Módulos, informes, flujos e integraciones en Python, para que Odoo siga exactamente la forma de trabajar de su empresa.' },
                { title: 'Soporte', description: 'Atención a empresas que ya usan Odoo y necesitan ajustes, nuevas funcionalidades o ayuda en el día a día.' },
            ],
        },
        'desenvolvimento-sob-medida': {
            nav: 'Desarrollo a medida',
            kicker: 'Software a medida',
            title: 'Desarrollo de sistemas a medida',
            intro: 'Cuando ningún sistema listo resuelve, desarrollamos la aplicación en la tecnología que ya forma parte de su entorno, conectada al ERP y a los sistemas que su empresa ya usa.',
            items: [
                { title: 'Aplicaciones desde cero', description: 'Del relevamiento a la entrega, con especificación, criterios de aceptación, pruebas y documentación.' },
                { title: 'Integraciones', description: 'Sistemas que se comunican: ERP, e-commerce, bancos, gobierno y herramientas internas.' },
                { title: 'Tecnologías', description: 'Python y Odoo, Java, Oracle APEX y .NET.' },
                { title: 'Evolución de sistemas', description: 'Mantenimiento y nuevas funcionalidades en sistemas que su empresa ya tiene.' },
            ],
        },
        'ia-e-dados': {
            nav: 'IA y datos',
            kicker: 'Inteligencia artificial',
            title: 'IA y datos para empresas',
            intro: 'Construimos agentes de IA y asistentes que leen documentos, consultan los datos de la empresa y responden en lenguaje natural, con seguridad, protección de datos y aprobación humana donde importa.',
            items: [
                { title: 'Agentes de IA', description: 'Agentes que realizan tareas del día a día, como calificar contactos o preparar documentos, siempre revisados por una persona.' },
                { title: 'Proyectos LLM', description: 'Asistentes basados en el contexto de su empresa para responder preguntas y apoyar a los equipos.' },
                { title: 'Conversación con datos', description: 'Consultas en lenguaje natural sobre grandes volúmenes de datos, sin depender de informes listos.' },
                { title: 'Minería de datos', description: 'Organización y análisis de datos para encontrar patrones y apoyar decisiones.' },
            ],
        },
        'cloud-e-infraestrutura': {
            nav: 'Cloud e infraestructura',
            kicker: 'Cloud y bases de datos',
            title: 'Cloud, infraestructura y bases de datos',
            intro: 'Planificamos, migramos y operamos ambientes en la nube y cuidamos sus bases de datos, con foco en seguridad, disponibilidad y costos controlados.',
            items: [
                { title: 'Nube', description: 'Ambientes en AWS, Microsoft Azure, Google Cloud y Oracle, de la planificación a la operación.' },
                { title: 'Migración', description: 'Paso de servidores locales a la nube, con plan, pruebas y vuelta atrás definida.' },
                { title: 'Bases de datos', description: 'Rendimiento, respaldo, seguridad, actualizaciones y monitoreo para mantener los sistemas estables.' },
                { title: 'Seguridad', description: 'Acceso cifrado, ambientes aislados y prácticas alineadas con la protección de datos.' },
            ],
        },
        consultoria: {
            nav: 'Consultoría',
            kicker: 'Procesos, proyectos y personas',
            title: 'Consultoría en procesos, proyectos y capacitación',
            intro: 'Antes de automatizar, entendemos cómo sucede el trabajo. Mapeamos procesos, coordinamos proyectos complejos, capacitamos equipos y asignamos profesionales a su equipo.',
            items: [
                { title: 'Ingeniería de procesos', description: 'Mapeo con BPMN y minería de procesos para encontrar cuellos de botella y rediseñar áreas.' },
                { title: 'Gestión de proyectos complejos', description: 'Iniciativas con muchas áreas, proveedores y plazos, con prácticas ágiles, gobernanza y trazabilidad.' },
                { title: 'Capacitación', description: 'Cursos a medida en tecnología y negocios, presenciales u online.' },
                { title: 'Profesionales asignados', description: 'Especialistas en su equipo (body shop) o a cargo de un frente completo, con entregas e indicadores acordados (outsourcing).' },
            ],
        },
    },
};

export const SERVICE_CONTENT: Record<Locale, typeof pt> = { 'pt-BR': pt, en, es };
