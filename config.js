/**
 * CONFIGURAÇÕES DO MOSKATO CAMPING
 * 
 * Este arquivo permite alterar os dados do cardápio sem precisar mexer no código principal.
 * Siga as instruções nos comentários para editar.
 */

const SETTINGS = {
    // TAXA DE CÂMBIO
    // Mude o número abaixo para alterar o valor do Euro (Ex: 103)
    exchangeRate: 95,

    // CONEXÃO WI-FI
    // Altere o nome e a senha que aparecem no rodapé e no link de conexão
    wifiName: 'Moskato_5G',
    wifiPassword: 'moskato26',

    // LOCALIZAÇÃO (GOOGLE MAPS)
    // Cole aqui o link direto do Google Maps para o seu estabelecimento
    mapsLink: 'https://www.google.com/maps/place/Camping+Moskato+LIVADH+(the+only+one)/@40.1103699,19.7229566,18.42z/data=!4m11!3m10!1s0x135b2f234e09cd9b:0xa5f4116446e98fc1!5m2!4m1!1i2!8m2!3d40.1105625!4d19.7233021!9m1!1b1!16s%2Fg%2F11b5z3rsgz?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D'
};

/**
 * DADOS DO CARDÁPIO
 * 
 * Para cada prato, você pode editar o preço, nome e descrição nos 4 idiomas.
 * AL = Albanês | EN = Inglês | DE = Alemão | PL = Polonês
 */
const MENU_DATA = [
    {
        category: { en: "BREAKFAST", al: "MËNGJESI", de: "FRÜHSTÜCK", pl: "ŚNIADANIE" },
        items: [
            { 
                names: { en: "Simple omelette", al: "Omletë e thjeshtë", de: "Einfaches Omelett", pl: "Prosty omlet" }, 
                price: 350, 
                img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "3 fresh local eggs, olive oil and fine herbs. Grilled.",
                    al: "3 vezë të freskëta vendi, vaj ulliri dhe erëza të holla. Gatuar në zgarë.",
                    de: "3 frische Eier aus der Region, Olivenöl und feine Kräuter. Gegrillt.",
                    pl: "3 świeże lokalne jajka, oliwa z oliwek i zioła. Grillowane."
                }
            },
            { 
                names: { en: "Omelette with cheese", al: "Omletë me djathtë", de: "Omelett mit Käse", pl: "Omlet z serem" }, 
                price: 400, 
                img: "https://images.unsplash.com/photo-1510693240891-2309d8389c38?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "3 fresh eggs, Albanian Feta cheese (Djathë i bardhë). Grilled.",
                    al: "3 vezë të freskëta, djathë i bardhë Feta dhe erëza. Gatuar në zgarë.",
                    de: "3 frische Eier, albanischer Feta-Käse (Djathë i bardhë). Gegrillt.",
                    pl: "3 świeże jajka, albański ser Feta (Djathë i bardhë). Grillowane."
                }
            },
            { 
                names: { en: "Omelette with cheese and ham", al: "Omletë me djathtë e proshutë", de: "Omelett mit Käse und Schinken", pl: "Omlet z serem i szynką" }, 
                price: 500, 
                img: "https://images.unsplash.com/photo-1494597706938-de2cd71421a5?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "3 fresh eggs, Albanian Feta, sliced cooked ham. Grilled.",
                    al: "3 vezë të freskëta, djathë i bardhë, proshutë e gatuar. Gatuar në zgarë.",
                    de: "3 frische Eier, albanischer Feta, gekochter Schinken. Gegrillt.",
                    pl: "3 świeże jajka, albańska Feta, szynka gotowana. Grillowane."
                }
            },
            { 
                names: { en: "Butter / Honey / Marmalade", al: "Gjalpë / Mjaltë / Marmelatë", de: "Butter / Honig / Marmelade", pl: "Masło / Miód / Marmolada" }, 
                price: 400, 
                img: "https://images.unsplash.com/photo-1541334946952-671e359218d6?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Served with warm handmade local bread (Bukë fshati). Fresh.",
                    al: "Shërbehet me bukë fshati të ngrohtë të bërë vetë. E freskët.",
                    de: "Serviert mit warmem hausgemachtem Brot (Bukë fshati). Frisch.",
                    pl: "Podawane z ciepłym domowym chlebem (Bukë fshati). Świeże."
                }
            },
            { 
                names: { en: "Boiled egg", al: "Vezë e zier", de: "Gekochtes Ei", pl: "Jajko gotowane" }, 
                price: 100, 
                img: "https://images.unsplash.com/photo-1525816422954-467ae8237328?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fresh local egg, boiled to perfection. Served with salt and pepper.",
                    al: "Vezë e freskët fshati, e zier në perfeksion. Shërbehet me kripë dhe piper.",
                    de: "Frisches Ei aus der Region, perfekt gekocht. Serviert mit Salz und Pfeffer.",
                    pl: "Świeże lokalne jajko, ugotowane na twardo. Podawane z solą i pieprzem."
                }
            },
            { 
                names: { en: "Tost", al: "Tost", de: "Toast", pl: "Tost" }, 
                price: 200, 
                img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Grilled bread with Kaçkavall cheese and ham. Pressed.",
                    al: "Bukë e pjekur në zgarë me djathtë Kaçkavall dhe proshutë. E shtypur.",
                    de: "Gegrilltes Brot mit Kaçkavall-Käse und Schinken. Gepresst.",
                    pl: "Grillowany chleb z serem Kaçkavall i szynką. Zapiekany."
                }
            },
            { 
                names: { en: "Donats with honey", al: "Petulla me mjaltë", de: "Donuts mit Honig", pl: "Pączki z miodem" }, 
                price: 500, 
                img: "https://images.unsplash.com/photo-1524350300363-dc7396ff6d07?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Traditional fried dough served with mountain honey. Fried.",
                    al: "Petulla tradicionale të shërbyera me mjaltë mali. Të skuqura.",
                    de: "Traditioneller Brandteig serviert mit Berghonig. Frittiert.",
                    pl: "Tradycyjne ciasto smażone podawane z miodem górskim. Smażone."
                }
            },
            { 
                names: { en: "Pancakes with honey", al: "Krepa me mjaltë", de: "Pfannkuchen mit Honig", pl: "Naleśniki z miodem" }, 
                price: 500, 
                img: "https://images.unsplash.com/photo-1528207776546-365bb710ee9a?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Soft handmade pancakes with mountain honey. Freshly made.",
                    al: "Krepa të buta të bëra Vetë me mjaltë mali. Të bëra në moment.",
                    de: "Weiche handgemachte Pfannkuchen mit Berghonig. Frisch zubereitet.",
                    pl: "Miękkie ręcznie robione naleśniki z miodem górskim. Świeżo robione."
                }
            },
            { 
                names: { en: "Jogurt", al: "Jogurt", de: "Joghurt", pl: "Jogurt" }, 
                price: 200, 
                img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Handmade local yogurt, thick and creamy. Fresh.",
                    al: "Jogurt fshati i bërë vetë, i trashë dhe kremoz. I freskët.",
                    de: "Handgemachter Joghurt aus der Region, dick und cremig. Frisch.",
                    pl: "Ręcznie robiony lokalny jogurt, gęsty i kremowy. Świeży."
                }
            },
        ]
    },
    {
        category: { en: "SALADS & APPETIZERS", al: "SALLATA DHE PARAPRESË", de: "SALATE & VORSPEISEN", pl: "SAŁATKI I PRZYSTAWKI" },
        items: [
            { 
                names: { en: "Greek salad", al: "Sallatë Greke", de: "Griechischer Salat", pl: "Sałatka grecka" }, 
                price: 600, 
                img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Tomato, cucumber, onion, Himarë olives, Feta cheese and oregano. Fresh.",
                    al: "Domate, kastravec, qepë, ullinj Himare, djathtë Feta dhe rigon. E freskët.",
                    de: "Tomate, Gurke, Zwiebel, Himarë-Oliven, Feta-Käse und Oregano. Frisch.",
                    pl: "Pomidor, ogórek, cebula, oliwki z Himarë, ser Feta i oregano. Świeża."
                }
            },
            { 
                names: { en: "Green salad", al: "Sallatë jeshile", de: "Grüner Salat", pl: "Zielona sałatka" }, 
                price: 500, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Mix of local green leaves, lemon and olive oil dressing. Fresh.",
                    al: "Miks gjethesh jeshile të freskëta, limon dhe vaj ulliri. E freskët.",
                    de: "Gemischte grüne Blätter aus der Region, Zitronen- und Olivenöl-Dressing. Frisch.",
                    pl: "Mix lokalnych zielonych sałat, sos cytrynowy i oliwa z oliwek. Świeża."
                }
            },
            { 
                names: { en: "Chef salad", al: "Sallata e shefit", de: "Chef-Salat", pl: "Sałatka szefa" }, 
                price: 800, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Leaf mix, boiled egg, ham, cheese, tomato and special sauce. Fresh.",
                    al: "Gjethe jeshile, vezë e zier, proshutë, djathtë, domate dhe salcë speciale. E freskët.",
                    de: "Blatttmischung, gekochtes Ei, Schinken, Käse, Tomate und Spezialsauce. Frisch.",
                    pl: "Mieszanka sałat, ugotowane jajko, szynka, ser, pomidor i specjalny sos. Świeża."
                }
            },
            { 
                names: { en: "White cheese", al: "Djathtë i bardhë", de: "Weißer Käse", pl: "Biały ser" }, 
                price: 300, img: "https://images.unsplash.com/photo-1486297678162-ad2ae5fa739d?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Traditional Albanian Feta cheese served with olive oil. Fresh.",
                    al: "Djathtë i bardhë Feta tradicional i shërbyer me vaj ulliri. I freskët.",
                    de: "Traditioneller albanischer Feta-Käse serviert mit Olivenöl. Frisch.",
                    pl: "Tradycyjny albański ser Feta podawany z oliwą z oliwek. Świeży."
                }
            },
            { 
                names: { en: "Saganaki", al: "Saganaki", de: "Saganaki", pl: "Saganaki" }, 
                price: 600, img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fried firm yellow cheese served with lemon. Pan-fried.",
                    al: "Djathtë Kaçkavall i skuqur i shërbyer me limon. I skuqur në tigan.",
                    de: "Frittierter fester gelber Käse serviert mit Zitrone. Pfannengebraten.",
                    pl: "Smażony twardy żółty ser podawany z cytryną. Smażony na patelni."
                }
            },
            { 
                names: { en: "Xaxiqi", al: "Xaxiqi", de: "Xaxiqi", pl: "Tzatzyki" }, 
                price: 350, img: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Greek yogurt, cucumber, fresh garlic, dill and olive oil. Cold appetizer.",
                    al: "Iogurt grek, kastravec, hudhër, aneth dhe vaj ulliri. Sallatë e ftohtë.",
                    de: "Griechischer Joghurt, Gurke, frischer Knoblauch, Dill und Olivenöl. Kalte Vorspeise.",
                    pl: "Grecki jogurt, ogórek, świeży czosnek, koper i oliwa z oliwek. Zimna przystawka."
                }
            },
            { 
                names: { en: "Skordalia", al: "Skordalia", de: "Skordalia", pl: "Skordalia" }, 
                price: 350, img: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Creamy potato mash with garlic, olive oil and vinegar. Cold appetizer.",
                    al: "Pure patate me hudhër, vaj ulliri dhe pak uthull. Sallatë e ftohtë.",
                    de: "Cremiges Kartoffelpüree mit Knoblauch, Olivenöl und Essig. Kalte Vorspeise.",
                    pl: "Kremowe puree ziemniaczane z czosnkiem, oliwą z oliwek i octem. Zimna przystawka."
                }
            },
            { 
                names: { en: "Patatoes frite", al: "Patate të skuqura", de: "Pommes frites", pl: "Frytki" }, 
                price: 400, img: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Freshly cut local potatoes fried in olive oil. Fried.",
                    al: "Patate të freskëta fshati të skuqura në vaj. Të skuqura.",
                    de: "Frisch geschnittene Kartoffeln aus der Region, in Öl frittiert. Frittiert.",
                    pl: "Świeżo pokrojone lokalne ziemniaki smażone w oleju. Smażone."
                }
            },
            { 
                names: { en: "Patatoes with cheese", al: "Patate me djathtë", de: "Kartoffeln mit Käse", pl: "Ziemniaki z serem" }, 
                price: 500, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fried potatoes topped with grated local cheese. Fried.",
                    al: "Patate të skuqura me djathë të bardhë fshati sipër. Të skuqura.",
                    de: "Frittierte Kartoffeln mit geriebenem Käse aus der Region. Frittiert.",
                    pl: "Smażone ziemniaki posypane tartym lokalnym serem. Smażone."
                }
            },
            { 
                names: { en: "Olives", al: "Ullinj", de: "Oliven", pl: "Oliwki" }, 
                price: 350, img: "https://images.unsplash.com/photo-1563823251941-b9989d1e11d2?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Selected olives from Himarë region with herbs. Fresh.",
                    al: "Ullinj të përzgjedhur nga rajoni i Himarës me rigon. Të freskët.",
                    de: "Ausgewählte Oliven aus der Region Himarë mit Kräutern. Frisch.",
                    pl: "Wyselekcjonowane oliwki z regionu Himarë z ziołami. Świeże."
                }
            },
            { 
                names: { en: "Vegetables grill", al: "Perime në zgarë", de: "Gegrilltes Gemüse", pl: "Grillowane warzywa" }, 
                price: 800, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Zucchini, aubergine, peppers and mushrooms grilled on charcoal. Grilled.",
                    al: "Kunguj, patëllxhanë, speca dhe kërpudha të pjekura në zgarë. Gatuar në zgarë.",
                    de: "Zucchini, Auberginen, Paprika und Pilze auf Holzkohle gegrillt. Gegrillt.",
                    pl: "Cukinia, bakłażan, papryka i pieczarki grillowane na węglu drzewnym. Grillowane."
                }
            },
        ]
    },
    {
        category: { en: "PASTA & RISOTTO", al: "PASTA DHE RIZOTO", de: "PASTA & RISOTTO", pl: "MAKARONY I RISOTTO" },
        items: [
            { 
                names: { en: "Linguini sea fruits", al: "Linguini fruta deti", de: "Linguini Meeresfrüchte", pl: "Linguini z owocami morza" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Linguini with fresh mussels, calamar, shrimp, garlic and white wine. Sautéed.",
                    al: "Linguini me midhje, kallamarë, karkaleca, hudhër dhe verë të bardhë. Sautéed.",
                    de: "Linguini mit frischen Muscheln, Calamari, Garnelen, Knoblauch und Weißwein. Sautiert.",
                    pl: "Linguini ze świeżymi małżami, kalmarami, krewetkami, czosnkiem i białym winem. Smażone."
                }
            },
            { 
                names: { en: "Linguini shrimp", al: "Linguini me karkalec", de: "Linguini Garnelen", pl: "Linguini z krewetkami" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Linguini with fresh shrimp, garlic, cherry tomatoes and parsley. Sautéed.",
                    al: "Linguini me karkaleca të freskët, hudhër, domate qershi dhe borzilok. Sautéed.",
                    de: "Linguini mit frischen Garnelen, Knoblauch, Cherrytomaten und Petersilie. Sautiert.",
                    pl: "Linguini ze świeżymi krewetkami, czosnkiem, pomidorkami cherry i pietruszką. Smażone."
                }
            },
            { 
                names: { en: "Bolognese", al: "Bologneze", de: "Bolognese", pl: "Bolognese" }, 
                price: 700, img: "https://images.unsplash.com/photo-1598866539627-9a6983731397?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Slow-cooked tomato sauce with local minced beef and spices. Simmered.",
                    al: "Salcë domate e gatuar ngadalë me mish viçi dhe erëza mesdhetare. E zier.",
                    de: "Langsam gekochte Tomatensauce mit lokalem Rinderhackfleisch und Gewürzen. Geköchelt.",
                    pl: "Wolno gotowany sos pomidorowy z lokalną wołowiną i przyprawami. Gotowany."
                }
            },
            { 
                names: { en: "Carbonara", al: "Karbonara", de: "Carbonara", pl: "Carbonara" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Classical recipe with egg yolk, pecorino cheese and crispy pancetta. Cooked.",
                    al: "Recetë klasike me të verdhën e vezës, djathë pecorino dhe pançetë krokante. E gatuar.",
                    de: "Klassisches Rezept mit Eigelb, Pecorino-Käse und knuspriger Pancetta. Gekocht.",
                    pl: "Klasyczny przepis z żółtkiem jaja, serem pecorino i chrupiącą pancettą. Gotowane."
                }
            },
            { 
                names: { en: "Panna & ham", al: "Pana e proshutë", de: "Panna & Schinken", pl: "Panna i szynka" }, 
                price: 900, img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Pasta with creamy white sauce, ham and local herbs. Sautéed.",
                    al: "Pasta me pana, proshutë dhe erëza mesdhetare. Sautéed.",
                    de: "Pasta mit cremiger weißer Sauce, Schinken und lokalen Kräutern. Sautiert.",
                    pl: "Makaron z kremowym białym sosem, szynką i lokalnymi ziołami. Smażone."
                }
            },
            { 
                names: { en: "Risotto sea food", al: "Rizoto fruta deti", de: "Meeresfrüchte-Risotto", pl: "Risotto z owocami morza" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Rice with fresh mussels, calamar, shrimp and white wine. Simmered.",
                    al: "Rizoto me midhje, kallamarë, karkaleca dhe verë të bardhë. E zier.",
                    de: "Reis mit frischen Muscheln, Calamari, Garnelen und Weißwein. Geköchelt.",
                    pl: "Ryż ze świeżymi małżami, kalmarami, krewetkami i białym winem. Gotowane."
                }
            },
        ]
    },
    {
        category: { en: "SOUPS & TRADITIONALS", al: "SUPA DHE TRADICIONALE", de: "SUPPEN & TRADITIONELL", pl: "ZUPY I TRADYCYJNE" },
        items: [
            { 
                names: { en: "Fish Soup", al: "Supë peshku", de: "Fischsuppe", pl: "Zupa rybna" }, 
                price: 700, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fresh fish broth with vegetables and local herbs. Freshly made.",
                    al: "Lëng peshku i freskët me perime dhe erëza vendi. E freskët.",
                    de: "Frische Fischbrühe mit Gemüse und regionalen Kräutern. Frisch zubereitet.",
                    pl: "Świeży bulion rybny z warzywami i lokalnymi ziołami. Świeżo robiona."
                }
            },
            { 
                names: { en: "Vegetable soup", al: "Supë perimesh", de: "Gemüsesuppe", pl: "Zupa warzywna" }, 
                price: 600, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Mix of local seasonal vegetables cooked together. Freshly made.",
                    al: "Miks perimesh freskëta të gatuara së bashku. E freskët.",
                    de: "Mischung aus lokalen saisonalen Gemüsesorten, zusammen gekocht. Frisch zubereitet.",
                    pl: "Mieszanka lokalnych warzyw sezonowych gotowanych razem. Świeżo robiona."
                }
            },
            { 
                names: { en: "Tasqebap", al: "Tasqebap", de: "Tasqebap", pl: "Tasqebap" }, 
                price: 700, img: "https://images.unsplash.com/photo-1547050605-2f8d22420744?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Traditional veal stew with red wine, onion and tomato. Braised.",
                    al: "Gjellë tradicionale me mish viçi, verë të kuqe, qepë dhe domate. E zier.",
                    de: "Traditioneller Kalbseintopf mit Rotwein, Zwiebeln und Tomaten. Geschmort.",
                    pl: "Tradycyjny gulasz cielęcy z czerwonym winem, cebulą i pomidorami. Duszony."
                }
            },
            { 
                names: { en: "Turli", al: "Turli", de: "Turli", pl: "Turli" }, 
                price: 700, img: "https://images.unsplash.com/photo-1547050605-2f8d22420744?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Mixed seasonal vegetables slow-cooked in a clay pot. Slow-cooked.",
                    al: "Miks perimesh gatuar ngadalë në enë balte. E gatuar ngadalë.",
                    de: "Gemischte saisonale Gemüsesorten, langsam im Tontopf gekocht. Langsam gegart.",
                    pl: "Mieszane warzywa sezonowe wolno gotowane w glinianym naczyniu. Wolno gotowane."
                }
            },
        ]
    },
    {
        category: { en: "MEAT", al: "MISH", de: "FLEISCH", pl: "MIĘSO" },
        items: [
            { 
                names: { en: "Pork chow", al: "Mish derri", de: "Schweinefleisch", pl: "Wieprzowina" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Tender pork meat grilled on charcoal with sea salt. Grilled.",
                    al: "Mish derri i butë i pjekur në zgarë me kripë deti. Gatuar në zgarë.",
                    de: "Zartes Schweinefleisch auf Holzkohle gegrillt mit Meersalz. Gegrillt.",
                    pl: "Delikatne mięso wieprzowe grillowane na węglu drzewnym z solą morską. Grillowane."
                }
            },
            { 
                names: { en: "Chicken fillet", al: "Fileto pule", de: "Hähnchenfilet", pl: "Filet z kurczaka" }, 
                price: 900, img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Juicy chicken fillet grilled on charcoal. Grilled.",
                    al: "Fileto pule e lëngshme e pjekur në zgarë. Gatuar në zgarë.",
                    de: "Saftiges Hähnchenfilet auf Holzkohle gegrillt. Gegrillt.",
                    pl: "Soczysty filet z kurczaka grillowany na węglu drzewnym. Grillowany."
                }
            },
            { 
                names: { en: "Beef chow", al: "Mish viçi", de: "Rindfleisch", pl: "Wołowina" }, 
                price: 1700, img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Beef cut grilled to your liking with sea salt. Grilled.",
                    al: "Mish viçi i pjekur në zgarë sipas dëshirës. Gatuar në zgarë.",
                    de: "Rindfleisch nach Belieben gegrillt mit Meersalz. Gegrillt.",
                    pl: "Kawałek wołowiny grillowany według uznania z solą morską. Grillowany."
                }
            },
            { 
                names: { en: "Lamb ribs", al: "Brinjë qengji", de: "Lammrippchen", pl: "Żeberka jagnięce" }, 
                price: 1700, img: "https://images.unsplash.com/photo-1518492104633-9097e3a35d88?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Lamb ribs grilled on charcoal, oregano and sea salt. Grilled.",
                    al: "Brinjë qengji në zgarë me rigon dhe kripë deti. Gatuar në zgarë.",
                    de: "Lammrippchen auf Holzkohle gegrillt, Oregano und Meersalz. Gegrillt.",
                    pl: "Żeberka jagnięce grillowane na węglu drzewnym z oregano i solą morską. Grillowane."
                }
            },
            { 
                names: { en: "Meat mix", al: "Mish i përzier", de: "Gemischtes Fleisch", pl: "Mieszanka mięs" }, 
                price: 2600, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Variation of different grilled meats. For sharing. Grilled.",
                    al: "Miks i llojeve të ndryshme të mishit në zgarë. Për ta ndarë. Gatuar në zgarë.",
                    de: "Variation verschiedener gegrillter Fleischsorten. Zum Teilen. Gegrillt.",
                    pl: "Wariacja różnych grillowanych mięs. Do podziału. Grillowane."
                }
            },
        ]
    },
    {
        category: { en: "SEA FOOD", al: "FRUTA DETI", de: "MEERESFRÜCHTE", pl: "OWOCE MORZA" },
        items: [
            { 
                names: { en: "Sardines", al: "Sardele", de: "Sardinen", pl: "Sardynki" }, 
                price: 800, img: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fresh local sardines, grilled whole with lemon. Grilled.",
                    al: "Sardele të freskëta Himare, pjekur të plota me limon. Gatuar në zgarë.",
                    de: "Frische lokale Sardinen, ganz gegrillt mit Zitrone. Gegrillt.",
                    pl: "Świeże lokalne sardynki, grillowane w całości z cytryną. Grillowane."
                }
            },
            { 
                names: { en: "Callamary grill", al: "Kallamari në zgarë", de: "Gegrillter Tintenfisch", pl: "Kalmary grillowane" }, 
                price: 1200, img: "https://images.unsplash.com/photo-1590502160462-099718447831?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Fresh squid grilled on charcoal with olive oil. Grilled.",
                    al: "Kallamarë të freskët në zgarë me vaj ulliri dhe limon. Gatuar në zgarë.",
                    de: "Frischer Tintenfisch auf Holzkohle gegrillt mit Olivenöl. Gegrillt.",
                    pl: "Świeże kalmary grillowane na węglu drzewnym z oliwą z oliwek. Grillowane."
                }
            },
            { 
                names: { en: "Mix sea food", al: "Fruta deti mix", de: "Meeresfrüchte-Mix", pl: "Owoce morza mix" }, 
                price: 1300, img: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Variety of selected fresh grilled seafood. Grilled.",
                    al: "Miks i frutave të detit të përzgjedhura në zgarë. Gatuar në zgarë.",
                    de: "Variation ausgewählter frischer gegrillter Meeresfrüchte. Gegrillt.",
                    pl: "Różne wyselekcjonowane świeże grillowane owoce morza. Grillowane."
                }
            },
            { 
                names: { en: "Octapus", al: "Oktapod", de: "Oktopus", pl: "Ośmiornica" }, 
                price: 1500, img: "https://images.unsplash.com/photo-1550951160-8449c4701265?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Traditional octopus tentacles finished on the grill. Grilled.",
                    al: "Oktapod tradicional i pjekur në zgarë. Gatuar në zgarë.",
                    de: "Traditionelle Oktopustentakel fertig gegrillt. Gegrillt.",
                    pl: "Tradycyjne macki ośmiornicy z grilla. Grillowane."
                }
            },
            { 
                names: { en: "European seabass", al: "Levrek", de: "Europäischer Seebarsch", pl: "Labraks" }, 
                price: 1000, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
                description: {
                    en: "Whole fresh local seabass grilled on charcoal. Grilled.",
                    al: "Levrek i freskët vendi pjekur në zgarë. Gatuar në zgarë.",
                    de: "Ganze frische Wolfsbarsche aus der Region auf Holzkohle gegrillt. Gegrillt.",
                    pl: "Cały świeży lokalny labraks grillowany na węglu drzewnym. Grillowany."
                }
            },
        ]
    }
];
