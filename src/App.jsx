import React, { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDown, ArrowRight, BadgeCheck, Bell, Box,
  Check, ChevronDown, ChevronRight, CircleHelp, Cpu, Database, Download,
  Fan, FileText, Gauge, HardDrive, Info, Layers3, LayoutGrid, MemoryStick,
  Monitor, MoreHorizontal, PackageCheck, Plus, Power, RefreshCw, Search,
  Settings2, ShieldCheck, ShoppingCart, SlidersHorizontal, Sparkles,
  Thermometer, Trash2, Wallet, X, Zap
} from "lucide-react";
import {
  Button, Checkbox, Combobox, ContextMenu, Dialog, Glass, Input, Menu,
  Modal, ModalAction, ModalBody, ModalClose, ModalFooter, ModalHeader,
  ModalTitle, Progress, RadioGroup, ScrollArea, SearchField,
  SegmentedControl, Select, Sheet, Sidebar, SidebarContent, SidebarFooter,
  SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton,
  SidebarMenuSubItem, SidebarProvider, SidebarSeparator, SidebarTrigger,
  Slider, Spinner, Stepper, Switch, TabBar, Toolbar, ToolbarTitle, useSidebar
} from "glisse";

const catalog = [
  { id:"cpu-5600", type:"cpu", name:"AMD Ryzen 5 5600", detail:"6 ядер · 12 потоков · до 4.4 ГГц", price:8990, socket:"AM4", watts:65, tier:"value", icon:Cpu },
  { id:"cpu-7600", type:"cpu", name:"AMD Ryzen 5 7600", detail:"6 ядер · 12 потоков · до 5.1 ГГц", price:16990, socket:"AM5", watts:65, tier:"balanced", icon:Cpu },
  { id:"cpu-14400f", type:"cpu", name:"Intel Core i5-14400F", detail:"10 ядер · 16 потоков · до 4.7 ГГц", price:15990, socket:"LGA1700", watts:65, tier:"balanced", icon:Cpu },
  { id:"gpu-4060", type:"gpu", name:"GeForce RTX 4060 8 GB", detail:"Ada Lovelace · DLSS 3", price:32990, watts:115, length:245, tier:"value", icon:Monitor },
  { id:"gpu-5060ti", type:"gpu", name:"GeForce RTX 5060 Ti 16 GB", detail:"Blackwell · 16 GB GDDR7", price:52990, watts:180, length:280, tier:"balanced", icon:Monitor },
  { id:"gpu-9060xt", type:"gpu", name:"Radeon RX 9060 XT 16 GB", detail:"RDNA 4 · 16 GB GDDR6", price:46990, watts:160, length:270, tier:"balanced", icon:Monitor },
  { id:"mb-b550", type:"motherboard", name:"MSI B550M PRO-VDH", detail:"mATX · DDR4 · PCIe 4.0", price:9990, socket:"AM4", ram:"DDR4", form:"mATX", icon:Layers3 },
  { id:"mb-b650", type:"motherboard", name:"ASRock B650M-HDV/M.2", detail:"mATX · DDR5 · AM5", price:13990, socket:"AM5", ram:"DDR5", form:"mATX", icon:Layers3 },
  { id:"mb-b760", type:"motherboard", name:"Gigabyte B760M DS3H", detail:"mATX · DDR5 · LGA1700", price:12990, socket:"LGA1700", ram:"DDR5", form:"mATX", icon:Layers3 },
  { id:"ram-ddr4", type:"ram", name:"Kingston Fury Beast 32 GB", detail:"2 × 16 GB · DDR4-3200", price:6990, ram:"DDR4", icon:MemoryStick },
  { id:"ram-ddr5", type:"ram", name:"Kingston Fury Beast 32 GB", detail:"2 × 16 GB · DDR5-6000", price:10990, ram:"DDR5", icon:MemoryStick },
  { id:"ssd-1tb", type:"storage", name:"WD Black SN770 1 TB", detail:"NVMe M.2 · PCIe 4.0", price:7990, icon:HardDrive },
  { id:"ssd-2tb", type:"storage", name:"Samsung 990 EVO Plus 2 TB", detail:"NVMe M.2 · PCIe 4.0", price:14990, icon:HardDrive },
  { id:"psu-650", type:"psu", name:"DeepCool PK650D", detail:"650 W · 80+ Bronze", price:5990, watts:650, icon:Zap },
  { id:"psu-750", type:"psu", name:"be quiet! Pure Power 12 M", detail:"750 W · 80+ Gold · ATX 3.1", price:11990, watts:750, icon:Zap },
  { id:"case-air", type:"case", name:"DeepCool CH360", detail:"mATX · mesh front · 3 fans", price:7990, form:"mATX", maxGpu:320, icon:Box },
  { id:"case-pop", type:"case", name:"Fractal Design Pop Air", detail:"ATX · mesh front", price:10990, form:"ATX", maxGpu:405, icon:Box },
  { id:"cooler-224", type:"cooler", name:"ID-Cooling SE-224-XTS", detail:"Башенный кулер · 120 мм", price:2490, icon:Fan },
  { id:"cooler-ak", type:"cooler", name:"DeepCool AK400", detail:"Башенный кулер · 120 мм", price:3290, icon:Fan }
];

const groups = [
  { id:"cpu", label:"Процессор", short:"CPU", icon:Cpu },
  { id:"gpu", label:"Видеокарта", short:"GPU", icon:Monitor },
  { id:"motherboard", label:"Материнская плата", short:"MB", icon:Layers3 },
  { id:"ram", label:"Оперативная память", short:"RAM", icon:MemoryStick },
  { id:"storage", label:"Накопитель", short:"SSD", icon:HardDrive },
  { id:"psu", label:"Блок питания", short:"PSU", icon:Zap },
  { id:"case", label:"Корпус", short:"CASE", icon:Box },
  { id:"cooler", label:"Охлаждение", short:"COOL", icon:Fan }
];

const money = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
const byId = (id) => catalog.find((item) => item.id === id);
const initialBuild = {
  cpu:"cpu-5600", gpu:"gpu-5060ti", motherboard:"mb-b550", ram:"ram-ddr4",
  storage:"ssd-1tb", psu:"psu-650", case:"case-air", cooler:"cooler-224"
};

function SidebarWorkspaceTools() {
  const sidebar = useSidebar();
  return <div className="sidebar-main"><span className="eyebrow">BUILD WORKSPACE</span><b>Твоя конфигурация</b><small>Собери систему под свои задачи</small><Button size="sm" onClick={sidebar.toggleSidebar} icon={<SlidersHorizontal size={15}/>}>Настроить вид</Button></div>;
}

function SidebarExtras({ active, setActive }) {
  return (
    <>
      <SidebarProvider defaultOpen>
        <div className="sidebar-inner">
          <Sidebar aria-label="Навигация конфигуратора" value={active} onValueChange={setActive} collapsible="icon">
            <SidebarHeader>
              <div className="brand-lockup"><div className="brand-mark">F</div><div><b>FRAME</b><small>PC CONFIGURATOR</small></div></div>
              <SidebarTrigger aria-label="Свернуть меню" />
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Рабочее пространство</SidebarGroupLabel>
                <SidebarGroupAction aria-label="Добавить раздел"><Plus size={15}/></SidebarGroupAction>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem><SidebarMenuButton value="builder" tooltip="Конфигуратор"><Cpu/><span>Конфигуратор</span></SidebarMenuButton><SidebarMenuBadge>01</SidebarMenuBadge></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton value="catalog" tooltip="Каталог"><LayoutGrid/><span>Каталог</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton value="compatibility" tooltip="Совместимость"><ShieldCheck/><span>Совместимость</span></SidebarMenuButton><SidebarMenuAction showOnHover aria-label="Подробнее о проверке"><Info size={14}/></SidebarMenuAction></SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton value="saved" tooltip="Сохранённые сборки"><Database/><span>Сохранённые</span></SidebarMenuButton>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem><SidebarMenuSubButton value="saved-current">Моя сборка</SidebarMenuSubButton></SidebarMenuSubItem>
                        <SidebarMenuSubItem><SidebarMenuSubButton value="saved-presets">Пресеты</SidebarMenuSubButton></SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarSeparator/>
              <SidebarGroup>
                <SidebarGroupLabel>Поддержка</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem><SidebarMenuButton value="guide" tooltip="Гид по сборке"><FileText/><span>Гид по сборке</span></SidebarMenuButton></SidebarMenuItem>
                    <SidebarMenuItem><SidebarMenuButton value="help" tooltip="Помощь"><CircleHelp/><span>Помощь</span></SidebarMenuButton></SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter><div className="sidebar-status"><span className="status-dot"/><span>Система готова</span></div></SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <SidebarWorkspaceTools />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
}

function PartCard({ group, selected, onChoose, onClear, compatible, onDetails }) {
  const Icon = group.icon;
  const part = byId(selected);
  return (
    <ContextMenu aria-label={group.label} items={[
      { label:"Выбрать комплектующую", icon:<Plus size={15}/>, onSelect:onChoose },
      { label:"Характеристики", icon:<Info size={15}/>, onSelect:onDetails },
      "separator",
      { label:"Очистить слот", icon:<Trash2 size={15}/>, destructive:true, onSelect:onClear, disabled:!part }
    ]}>
      <Glass className="part-row" style={{ borderRadius:18, padding:14 }}>
        <div className="part-icon"><Icon size={19}/></div>
        <div className="part-copy">
          <div className="part-overline">{group.short} <span>{part ? "ВЫБРАНО" : "НЕ ВЫБРАНО"}</span></div>
          <b>{part?.name || "Добавить комплектующую"}</b>
          <small>{part?.detail || "Выберите компонент из каталога"}</small>
        </div>
        <div className="part-price">{part ? money(part.price) : "—"}</div>
        <Button size="sm" aria-label={part ? "Изменить " + group.label : "Добавить " + group.label} icon={part ? <ChevronDown size={16}/> : <Plus size={16}/>} onClick={onChoose}/>
      </Glass>
      {part && !compatible && <div className="inline-warning"><AlertTriangle size={13}/> Требует проверки совместимости</div>}
    </ContextMenu>
  );
}

export default function App() {
  const [build, setBuild] = useState(initialBuild);
  const [activeGroup, setActiveGroup] = useState("cpu");
  const [activeNav, setActiveNav] = useState("builder");
  const [tab, setTab] = useState("builder");
  const [usage, setUsage] = useState("gaming");
  const [budget, setBudget] = useState(100000);
  const [autoCheck, setAutoCheck] = useState(true);
  const [includeOS, setIncludeOS] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [buildName, setBuildName] = useState("Моя игровая сборка");
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailsId, setDetailsId] = useState(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("recommended");
  const [quantity, setQuantity] = useState(1);
  const [psuPreference, setPsuPreference] = useState("gold");
  const [catalogOnly, setCatalogOnly] = useState(false);

  const parts = groups.map(g => ({ ...g, part:byId(build[g.id]) }));
  const total = parts.reduce((sum, p) => sum + (p.part?.price || 0), 0) + (includeOS ? 8990 : 0);
  const cpu = byId(build.cpu), gpu = byId(build.gpu), board = byId(build.motherboard);
  const ram = byId(build.ram), psu = byId(build.psu), pcCase = byId(build.case);
  const estimatedWatts = (cpu?.watts || 0) + (gpu?.watts || 0) + 100;
  const compatibility = [
    { label:"Сокет процессора и платы", ok:!cpu || !board || cpu.socket === board.socket, detail:cpu && board ? cpu.socket + " / " + board.socket : "Выберите CPU и плату" },
    { label:"Тип оперативной памяти", ok:!ram || !board || ram.ram === board.ram, detail:ram && board ? ram.ram + " / " + board.ram : "Выберите RAM и плату" },
    { label:"Мощность блока питания", ok:!psu || psu.watts >= estimatedWatts * 1.25, detail:psu ? psu.watts + " Вт · ориентир " + Math.ceil(estimatedWatts * 1.25) + " Вт" : "Выберите блок питания" },
    { label:"Форм-фактор корпуса", ok:!board || !pcCase || (pcCase.form === "ATX" || pcCase.form === board.form), detail:board && pcCase ? board.form + " / корпус " + pcCase.form : "Выберите плату и корпус" },
    { label:"Длина видеокарты", ok:!gpu || !pcCase || gpu.length <= pcCase.maxGpu, detail:gpu && pcCase ? gpu.length + " мм / лимит " + pcCase.maxGpu + " мм" : "Выберите GPU и корпус" }
  ];
  const errors = compatibility.filter(c => !c.ok);
  const filtered = catalog.filter(p => p.type === activeGroup && (p.name + " " + p.detail).toLowerCase().includes(search.toLowerCase()));
  const sorted = [...filtered].sort((a,b) => sort === "price-up" ? a.price-b.price : sort === "price-down" ? b.price-a.price : a.name.localeCompare(b.name));
  const selectedDetails = detailsId ? byId(detailsId) : null;
  const readyCount = parts.filter(p => p.part).length;
  const completion = Math.round(readyCount / groups.length * 100);

  const choosePart = (id) => { setBuild(prev => ({ ...prev, [activeGroup]:id })); setSheetOpen(false); };
  const clearSlot = (id) => setBuild(prev => ({ ...prev, [id]:null }));
  const openPicker = (id) => { setActiveGroup(id); setSearch(""); setSheetOpen(true); };
  const resetBuild = () => { setBuild(initialBuild); setSaved(false); setDialogOpen(false); };
  const saveBuild = () => {
    setLoading(true);
    window.setTimeout(() => { setSaved(true); setLoading(false); setModalOpen(false); }, 450);
  };
  const exportBuild = () => {
    const payload = { name:buildName, usage, parts:Object.fromEntries(groups.map(g=>[g.label,byId(build[g.id])?.name || null])), total, compatibility };
    const blob = new Blob([JSON.stringify(payload,null,2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="frame-build.json"; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <SidebarExtras active={activeNav} setActive={(v)=>{setActiveNav(v); if(v==="catalog")setTab("catalog"); else if(v==="builder")setTab("builder");}}/>
      <main className="workspace">
        <Toolbar aria-label="Панель конфигуратора" items={[
          [ {label:"Назад", icon:<ArrowDown size={15}/>, onSelect:()=>setDialogOpen(true)} ],
          <ToolbarTitle title="PC Builder" subtitle="Сборка и совместимость компонентов"/>,
          "spacer",
          <SearchField aria-label="Быстрый поиск комплектующих" placeholder="Найти комплектующую…" value={query} onValueChange={setQuery}/>,
          [ {label:"Экспорт сборки", icon:<Download size={16}/>, onSelect:exportBuild}, {label:"Настройки", icon:<Settings2 size={16}/>, onSelect:()=>setModalOpen(true)} ]
        ]}/>
        <header className="page-heading">
          <div><span className="eyebrow">FRAME / CONFIGURATOR 01</span><h1>Собери свой <em>идеальный ПК.</em></h1><p>Подбери комплектующие, проверь совместимость и оцени стоимость системы.</p></div>
          <div className="heading-actions"><span className="live-pill"><span/> LIVE CONFIG</span><Menu aria-label="Действия со сборкой" items={[
            {label:"Сохранить сборку", icon:<BadgeCheck size={15}/>, onSelect:()=>setModalOpen(true)},
            {label:"Экспортировать JSON", icon:<Download size={15}/>, onSelect:exportBuild},
            "separator",
            {label:"Сбросить конфигурацию", icon:<Trash2 size={15}/>, destructive:true, onSelect:()=>setDialogOpen(true)}
          ]}/></div>
        </header>

        <div className="summary-grid">
          <Glass className="metric-card" style={{borderRadius:20,padding:18}}>
            <div className="metric-top"><span>Стоимость сборки</span><Wallet size={17}/></div>
            <strong>{money(total)}</strong><small>Ориентировочная сумма · × {quantity}</small>
          </Glass>
          <Glass className="metric-card" style={{borderRadius:20,padding:18}}>
            <div className="metric-top"><span>Выбрано компонентов</span><PackageCheck size={17}/></div>
            <strong>{readyCount}<i> / 8</i></strong><Progress aria-label="Заполнение сборки" value={completion} max={100}/><small>{completion}% конфигурации заполнено</small>
          </Glass>
          <Glass className="metric-card" style={{borderRadius:20,padding:18}}>
            <div className="metric-top"><span>Расчётное потребление</span><Zap size={17}/></div>
            <strong>{estimatedWatts}<i> W</i></strong><small>С запасом БП: {Math.ceil(estimatedWatts*1.25)} W</small>
          </Glass>
          <Glass className="metric-card metric-status" style={{borderRadius:20,padding:18}}>
            <div className="metric-top"><span>Совместимость</span><ShieldCheck size={17}/></div>
            <strong>{errors.length ? <span className="bad-number">{errors.length} ошибки</span> : "Проверка OK"}</strong><small>{errors.length ? "Есть несовместимые компоненты" : "Все выбранные параметры согласованы"}</small>
          </Glass>
        </div>

        <div className="content-grid">
          <section className="builder-panel">
            <div className="section-head">
              <div><span className="eyebrow">01 — CONFIGURATION</span><h2>Комплектующие</h2></div>
              <SegmentedControl aria-label="Тип сборки" size="sm" items={[
                {value:"gaming",label:"Игры"},{value:"work",label:"Работа"},{value:"creator",label:"Контент"}
              ]} value={usage} onValueChange={setUsage}/>
            </div>
            <div className="build-name-row">
              <Input aria-label="Название сборки" value={buildName} onValueChange={setBuildName} placeholder="Название сборки"/>
              <span className="saved-indicator">{saved ? <><Check size={13}/> Сохранено</> : "Черновик"}</span>
            </div>
            <div className="parts-list">
              {groups.map(g=><PartCard key={g.id} group={g} selected={build[g.id]} compatible={compatibility.every(c=>c.ok)} onChoose={()=>openPicker(g.id)} onClear={()=>clearSlot(g.id)} onDetails={()=>setDetailsId(build[g.id])}/>)}
            </div>
            <div className="build-footer">
              <div className="footer-options">
                <label className="option-line"><Checkbox checked={includeOS} onCheckedChange={setIncludeOS}/> <span>Добавить ОС в расчёт <small>Ориентировочно +8 990 ₽</small></span></label>
                <label className="option-line"><Switch checked={autoCheck} onCheckedChange={setAutoCheck} aria-label="Автоматическая проверка"/> <span>Автопроверка <small>Проверять при каждом изменении</small></span></label>
              </div>
              <div className="build-buttons">
                <Button onClick={()=>setDialogOpen(true)}><RefreshCw size={15}/> Сбросить</Button>
                <Button variant="filled" onClick={()=>setModalOpen(true)}><BadgeCheck size={15}/> Сохранить сборку</Button>
              </div>
            </div>
          </section>

          <aside className="right-column">
            <Glass className="compat-card" style={{borderRadius:22,padding:18}}>
              <div className="section-head compact"><div><span className="eyebrow">02 — SYSTEM CHECK</span><h3>Совместимость</h3></div><ShieldCheck size={20}/></div>
              <div className="check-list">
                {compatibility.map((c,i)=><div className="check-row" key={c.label}><span className={c.ok?"check-icon":"check-icon is-bad"}>{c.ok?<Check size={13}/>:<X size={13}/>}</span><div><b>{c.label}</b><small>{c.detail}</small></div></div>)}
              </div>
              {errors.length>0 && <div className="warning-box"><AlertTriangle size={15}/><span>Найдено несовпадений: {errors.length}. Замени отмеченные компоненты.</span></div>}
              <div className="check-bottom"><span>Статус проверки</span><b className={errors.length?"text-warning":"text-good"}>{errors.length?"Требует внимания":"Совместимо"}</b></div>
            </Glass>

            <Glass className="budget-card" style={{borderRadius:22,padding:18}}>
              <div className="section-head compact"><div><span className="eyebrow">03 — BUDGET PLANNER</span><h3>Бюджет</h3></div><Wallet size={19}/></div>
              <div className="budget-value">{money(budget)}</div>
              <Slider aria-label="Бюджет сборки" min={40000} max={250000} step={5000} value={budget} onValueChange={setBudget}/>
              <div className="slider-labels"><span>40 000 ₽</span><span>250 000 ₽</span></div>
              <div className="budget-result"><span>Разница с бюджетом</span><b className={total>budget?"text-warning":"text-good"}>{total>budget?"+":""}{money(total-budget)}</b></div>
              <Progress aria-label="Использование бюджета" value={Math.min(100,total/budget*100)} max={100}/>
              <div className="budget-controls"><span>Количество ПК</span><Stepper aria-label="Количество одинаковых сборок" min={1} max={5} value={quantity} onValueChange={setQuantity}/></div>
            </Glass>

            <Glass className="power-card" style={{borderRadius:22,padding:18}}>
              <div className="section-head compact"><div><span className="eyebrow">04 — POWER PROFILE</span><h3>Блок питания</h3></div><Power size={18}/></div>
              <RadioGroup aria-label="Предпочтение по эффективности БП" orientation="horizontal" value={psuPreference} onValueChange={setPsuPreference} items={[
                {value:"bronze",label:"Bronze"},{value:"gold",label:"Gold"},{value:"platinum",label:"Platinum"}
              ]}/>
              <div className="power-note"><Zap size={15}/><span>Расчётная нагрузка: <b>{estimatedWatts} Вт</b>. Рекомендуется запас не менее 25%.</span></div>
            </Glass>

            <Glass className="catalog-promo" style={{borderRadius:22,padding:18}}>
              <div className="promo-icon"><Sparkles size={20}/></div><div><b>Не знаешь, с чего начать?</b><p>Открой каталог и подбери детали по назначению и бюджету.</p></div>
              <Button size="sm" onClick={()=>{setTab("catalog");setActiveNav("catalog");}}>Открыть каталог <ArrowRight size={14}/></Button>
            </Glass>
          </aside>
        </div>

        <section className="catalog-section">
          <div className="section-head"><div><span className="eyebrow">05 — PARTS LIBRARY</span><h2>Быстрый подбор</h2></div><div className="catalog-controls"><Combobox aria-label="Быстрый выбор процессора" items={catalog.filter(p=>p.type==="cpu").map(p=>({value:p.id,label:p.name}))} onValueChange={(v)=>v&&setBuild(prev=>({...prev,cpu:v}))} empty="Процессор не найден"/><SearchField aria-label="Поиск по каталогу" placeholder="Поиск модели…" value={search} onValueChange={setSearch}/><Select aria-label="Сортировка каталога" size="sm" value={sort} onValueChange={setSort} items={[{value:"recommended",label:"По названию"},{value:"price-up",label:"Сначала дешевле"},{value:"price-down",label:"Сначала дороже"}]}/></div></div>
          <TabBar aria-label="Категории комплектующих" value={activeGroup} onValueChange={setActiveGroup} items={groups.map(g=>({value:g.id,label:g.short,icon:<g.icon size={15}/> }))}/>
          <ScrollArea className="catalog-scroll" bar={0}>
            <div className="catalog-grid">
              {sorted.map(p=><Glass key={p.id} className="catalog-item" style={{borderRadius:18,padding:15}}>
                <div className="catalog-item-top"><span className="catalog-chip">{groups.find(g=>g.id===p.type)?.short}</span>{build[p.type]===p.id&&<span className="chosen-chip"><Check size={11}/> В сборке</span>}</div>
                <b>{p.name}</b><small>{p.detail}</small><div className="catalog-item-bottom"><strong>{money(p.price)}</strong><Button size="sm" variant={build[p.type]===p.id?"glass":"filled"} onClick={()=>setBuild(prev=>({...prev,[p.type]:p.id}))}>{build[p.type]===p.id?"Выбрано":"Добавить"}</Button></div>
              </Glass>)}
              {sorted.length===0&&<div className="empty-state">Ничего не найдено. Измени запрос.</div>}
            </div>
          </ScrollArea>
          <div className="catalog-note"><Info size={14}/> Каталог демонстрационный: цены и доступность требуют актуализации перед покупкой.</div>
        </section>

        <footer className="site-footer"><span>FRAME © 2026</span><span>PC BUILDING, WITHOUT GUESSWORK.</span><span>GLISSE UI / REACT</span></footer>
      </main>

      <TabBar className="mobile-tabs" aria-label="Основная навигация" value={tab} onValueChange={setTab} items={[
        {value:"builder",label:"Сборка",icon:<Cpu size={17}/>},
        {value:"catalog",label:"Каталог",icon:<LayoutGrid size={17}/>},
        {value:"check",label:"Проверка",icon:<ShieldCheck size={17}/>},
        {value:"saved",label:"Сохранено",icon:<Database size={17}/>}
      ]}/>

      <Sheet aria-label="Выбор комплектующей" title={"Выбрать: "+groups.find(g=>g.id===activeGroup)?.label} open={sheetOpen} onOpenChange={setSheetOpen} snapPoints={[0.55,0.9]} closeButton>
        <div className="sheet-content">
          <SearchField aria-label="Поиск комплектующей" placeholder="Найти модель…" value={search} onValueChange={setSearch}/>
          {filtered.map(p=><button className="picker-row" key={p.id} onClick={()=>choosePart(p.id)}>
            <div><b>{p.name}</b><small>{p.detail}</small></div><strong>{money(p.price)}</strong><Plus size={16}/>
          </button>)}
          {filtered.length===0&&<div className="empty-state">Нет подходящих позиций.</div>}
        </div>
      </Sheet>

      <Modal open={modalOpen} onOpenChange={setModalOpen} size="md">
        <Modal.Header><Modal.Title>Сохранить конфигурацию</Modal.Title><ModalAction><span className="modal-tag">FRAME BUILD</span></ModalAction><Modal.Close/></Modal.Header>
        <Modal.Body>
          <p className="modal-description">Сохрани текущий набор комплектующих под удобным названием.</p>
          <label className="modal-field">Название сборки<Input aria-label="Название сохраняемой сборки" value={buildName} onValueChange={setBuildName}/></label>
          <div className="modal-summary"><span>Компонентов выбрано</span><b>{readyCount} / 8</b><span>Итоговая стоимость</span><b>{money(total*quantity)}</b></div>
          <label className="option-line"><Checkbox defaultChecked/> <span>Включить отчёт о совместимости</span></label>
        </Modal.Body>
        <Modal.Footer><ModalClose>Отмена</ModalClose><Button variant="filled" loading={loading} onClick={saveBuild}>Сохранить</Button></Modal.Footer>
      </Modal>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen} title="Сбросить конфигурацию?" description="Текущий выбор комплектующих будет заменён стартовой сборкой. Это действие нельзя отменить." actions={<><Button onClick={()=>setDialogOpen(false)}>Отмена</Button><Button destructive onClick={resetBuild}>Сбросить</Button></>}/>

      <Dialog open={Boolean(selectedDetails)} onOpenChange={(open)=>!open&&setDetailsId(null)} title={selectedDetails?.name||"Характеристики"} description={selectedDetails?selectedDetails.detail+" · "+money(selectedDetails.price):""} actions={<Button variant="filled" onClick={()=>setDetailsId(null)}>Готово</Button>}/>

      <div className="loading-indicator" aria-live="polite">{loading&&<><Spinner size="sm" aria-label="Сохранение сборки"/> Сохранение…</>}</div>
    </div>
  );
}