-- Gift curator: starter database (week 1)
DROP TABLE IF EXISTS gifts;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE gifts (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  price_eur   REAL NOT NULL,
  best_for    TEXT,   -- friend, partner, parent, colleague, anyone
  occasion    TEXT,   -- birthday, thank_you, housewarming, holiday, any
  vibe        TEXT    -- cozy, practical, creative, fun, calm
);

INSERT INTO categories (id, name) VALUES
 (1,'Stationery'),(2,'Home'),(3,'Food & drink'),(4,'Wellbeing'),(5,'Experiences'),(6,'Books');

INSERT INTO gifts (name, category_id, price_eur, best_for, occasion, vibe) VALUES
 ('Linen-bound dot grid notebook',1,24,'anyone','any','creative'),
 ('Fountain pen starter set',1,45,'friend','birthday','creative'),
 ('Wax seal kit',1,32,'friend','birthday','creative'),
 ('Letterpress thank-you cards (10)',1,18,'colleague','thank_you','practical'),
 ('Undated weekly planner',1,28,'colleague','holiday','practical'),
 ('Watercolour travel set',1,38,'friend','birthday','creative'),
 ('Desk organiser in oak',1,55,'colleague','any','practical'),
 ('Personalised stamp',1,40,'partner','birthday','fun'),
 ('Hand-poured soy candle',2,26,'anyone','housewarming','cozy'),
 ('Ceramic plant pot with succulent',2,30,'colleague','housewarming','calm'),
 ('Merino throw blanket',2,95,'parent','holiday','cozy'),
 ('Pour-over coffee kit',2,48,'partner','birthday','practical'),
 ('Framed city map print',2,60,'friend','housewarming','creative'),
 ('Single-origin coffee subscription (3 months)',3,54,'partner','birthday','practical'),
 ('Korean tea sampler',3,22,'parent','thank_you','calm'),
 ('Olive oil tasting set',3,36,'parent','holiday','cozy'),
 ('Craft chocolate box',3,19,'colleague','thank_you','fun'),
 ('Hot sauce trio',3,25,'friend','birthday','fun'),
 ('Natural wine (2 bottles)',3,42,'friend','housewarming','fun'),
 ('Guided journal for reflection',4,21,'friend','any','calm'),
 ('Silk sleep mask',4,29,'partner','birthday','calm'),
 ('Bath salts set',4,24,'parent','thank_you','calm'),
 ('Yoga mat in cork',4,70,'partner','holiday','calm'),
 ('Pottery workshop for two',5,110,'partner','birthday','creative'),
 ('Cooking class voucher',5,85,'friend','birthday','fun'),
 ('Museum annual pass',5,65,'parent','holiday','calm'),
 ('Concert tickets (2)',5,120,'partner','birthday','fun'),
 ('Escape room for four',5,90,'colleague','any','fun'),
 ('Illustrated cookbook',6,35,'parent','housewarming','cozy'),
 ('Short story collection',6,18,'anyone','any','calm'),
 ('Design history coffee-table book',6,50,'friend','birthday','creative'),
 ('Puzzle book for commutes',6,12,'colleague','thank_you','fun');
