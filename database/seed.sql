--
-- PostgreSQL database dump
--

\restrict 9uTKzCct2EdET9IKMzpqva8ZmoeErLeKCxbbdGrUppR9N81vVava6SLaSBx6Ae2

-- Dumped from database version 17.12 (Debian 17.12-1.pgdg13+1)
-- Dumped by pg_dump version 17.12 (Debian 17.12-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: libraries; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.libraries (id, name, address, description, "createdAt", "updatedAt") VALUES (1, 'Библиотека имени А. С. Пушкина', 'ул. Пушкина, 18', 'Библиотека, специализирующаяся на русской и зарубежной классической литературе.', '2026-12-10 20:16:57.373845', '2026-12-10 20:16:57.373845');
INSERT INTO public.libraries (id, name, address, description, "createdAt", "updatedAt") VALUES (2, 'Центральная городская библиотека', 'ул. Ленина, 10', 'Библиотека с богатым фондом классической и современной литературы.', '2026-12-10 20:17:10.035216', '2026-12-10 20:17:10.035216');
INSERT INTO public.libraries (id, name, address, description, "createdAt", "updatedAt") VALUES (3, 'Молодёжная библиотека', 'ул. Мира, 25', 'Современная библиотека для подростков и молодёжи с художественной и образовательной литературой.', '2026-12-10 20:17:17.441042', '2026-12-10 20:17:17.441042');


--
-- Data for Name: books; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (13, 2, 'Отцы и дети', 'Иван Тургенев', 1862, 'Социально-психологический роман Ивана Сергеевича Тургенева (написан в 1860–1861 гг., опубликован в 1862 г.; действие происходит весной — летом 1859 года), посвящённый острым спорам поколений и кризису дворянской культуры накануне реформ.', '/uploads/covers/fathers-and-sons.jpg', true, 4, 4);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (15, 2, 'Вишнёвый сад', 'Антон Чехов', NULL, 'Разорившаяся помещица Любовь Раневская возвращается из Парижа в своё родовое имение, которое вот-вот продадут с молотка за долги. Чтобы спасти дом и знаменитый цветущий сад, практичный купец Лопахин предлагает вырубить деревья и сдать землю под дачи, но для хозяев это равносильно предательству прошлого.', '/uploads/covers/cherry-orchard.jpg', true, 5, 5);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (1, 3, 'Анна Каренина', 'Лев Толстой', 1878, 'Роман Льва Толстого о трагической любви замужней дамы Анны Карениной и блестящего офицера Алексея Вронского на фоне счастливой семейной жизни дворян Константина Лёвина и Кити Щербацкой. Масштабная картина нравов и быта дворянской среды Петербурга и Москвы второй половины XIX века, сочетающая философские размышления авторского alter ego Лёвина с передовыми в русской литературе психологическими зарисовками, а также сценами из жизни крестьян.', '/uploads/covers/anna-karenina.jpg', true, 4, 4);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (8, 1, 'Евгений Онегин', 'Александр Пушкин', 1833, 'Это не просто любовная история, а глубокое произведение, в котором через судьбу главного героя раскрывается трагедия «лишнего человека», показывается жизнь русского дворянства первой четверти XIX века и ставятся важные нравственные вопросы.', '/uploads/covers/onegin.jpg', true, 4, 4);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (2, 3, 'Евгений Онегин', 'Александр Пушкин', 1833, 'Это не просто любовная история, а глубокое произведение, в котором через судьбу главного героя раскрывается трагедия «лишнего человека», показывается жизнь русского дворянства первой четверти XIX века и ставятся важные нравственные вопросы.', '/uploads/covers/onegin.jpg', false, 3, 0);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (9, 1, 'Мастер и Маргарита', 'Михаил Булгаков', NULL, 'Это роман о приезде дьявола в Москву 1930-х годов, всепоглощающей любви и нравственном выборе человека перед лицом страха и власти', '/uploads/covers/master-and-margarita.jpg', false, 2, 0);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (4, 3, 'Герой нашего времени', 'Михаил Лермонтов', 1840, 'На фоне суровых пейзажей Кавказа разворачивается история Григория Печорина — умного, обаятельного и циничного молодого офицера, который мучается от внутренней пустоты и скуки. Обладая выдающимися способностями, он тратит их на опасные авантюры, дуэли и жестокие игры с чужими чувствами, принося несчастье всем, кто его любит.', '/uploads/covers/hero-of-our-time.jpg', true, 4, 4);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (14, 2, 'Идиот', 'Фёдор Достоевский', 1869, 'После долгого лечения в Швейцарии молодой князь Лев Мышкин возвращается в Петербург, где сразу оказывается в эпицентре страстей, интриг и борьбы за наследство. Его абсолютная искренность, доброта и наивность сталкиваются с цинизмом светского общества, для которого чистая душа выглядит как безумие.', '/uploads/covers/idiot.jpg', true, 3, 3);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (10, 1, 'Преступление и наказание', 'Фёдор Достоевский', 1866, 'История о бывшем студенте Родионе Раскольникове, который убивает старуху-процентщицу, пытаясь проверить свою теорию о том, что «необыкновенным» людям дозволено переступать через мораль', '/uploads/covers/crime-and-punishment.jpg', true, 6, 6);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (12, 2, 'Капитанская дочка', 'Александр Пушкин', 1836, 'Историческая повесть о чести, любви и событиях Пугачёвского восстания.', '/uploads/covers/captains-daughter.jpg', true, 7, 7);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (6, 1, 'Война и мир', 'Лев Толстой', 1869, 'Роман-эпопея, который соединяет судьбы дворянских семей, исторические события наполеоновских войн и философские размышления автора', '/uploads/covers/war-and-peace.jpg', true, 5, 5);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (11, 2, 'Война и мир', 'Лев Толстой', 1869, 'Роман-эпопея, который соединяет судьбы дворянских семей, исторические события наполеоновских войн и философские размышления автора', '/uploads/covers/war-and-peace.jpg', false, 2, 0);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (7, 1, 'Анна Каренина', 'Лев Толстой', 1878, 'Роман Льва Толстого о трагической любви замужней дамы Анны Карениной и блестящего офицера Алексея Вронского на фоне счастливой семейной жизни дворян Константина Лёвина и Кити Щербацкой. Масштабная картина нравов и быта дворянской среды Петербурга и Москвы второй половины XIX века, сочетающая философские размышления авторского alter ego Лёвина с передовыми в русской литературе психологическими зарисовками, а также сценами из жизни крестьян.', '/uploads/covers/anna-karenina.jpg', true, 3, 3);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (3, 3, 'Мёртвые души', 'Николай Гоголь', 1842, 'Предприимчивый чиновник Павел Чичиков приезжает в губернский город с необычной аферой: он скупает за бесценок числящихся по бумагам, но уже умерших крепостных крестьян, чтобы заложить их как живых и разбогатеть. Путешествуя по поместьям в поисках «мёртвых душ», он сталкивается с галереей колоритных помещиков, каждый из которых воплощает свой порок и духовную пустоту. За внешней сатирической интригой скрывается масштабный замысел автора о судьбе России и состоянии человеческой души.', '/uploads/covers/dead-souls.jpg', true, 5, 5);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (5, 3, 'Собачье сердце', 'Михаил Булгаков', NULL, 'В Москве эпохи нэпа выдающийся хирург профессор Преображенский проводит дерзкий эксперимент по пересадке человеческих гипофиза и семенников бездомному псу Шарику. Вместо омоложения и гармонии учёный получает развязного, хамоватого пролетария Шарикова, который быстро осваивает классовую риторику, пишет доносы и превращает спокойную квартиру профессора в кошмар.', '/uploads/covers/heart-of-a-dog.jpg', true, 3, 3);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (16, 1, 'Белые ночи', 'Фёдор Достаевский', 1848, 'Сентиментальная повесть о любви и одиночистве', NULL, true, 3, 3);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (17, 1, 'Пиковая дама', 'Александр Пушкин', 1834, 'Мистическая повесть о карточной игре, алчности и судьбе.', '/uploads/covers/40a26459-69fe-4c04-8594-f94c218570ad.jpeg', true, 4, 4);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (18, 1, 'Шинель', 'Николай Гоголь', 1842, 'Повесть о судьбе маленького человека, одиночестве и равнодушии общества.', '/uploads/covers/66bff04e-63d0-4375-9281-1aa76062a961.jpeg', true, 3, 3);
INSERT INTO public.books (id, "libraryId", title, author, year, description, "coverImage", "isAvailable", "totalCopies", "availableCopies") VALUES (19, 1, 'Ревизор', 'Николай Гоголь', 1836, 'Сатирическая комедия о чиновниках провинциального города. ', NULL, true, 3, 3);


--
-- Name: books_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.books_id_seq', 19, true);


--
-- Name: libraries_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.libraries_id_seq', 3, true);


--
-- PostgreSQL database dump complete
--

\unrestrict 9uTKzCct2EdET9IKMzpqva8ZmoeErLeKCxbbdGrUppR9N81vVava6SLaSBx6Ae2

