CREATE TABLE providers (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  category VARCHAR(50),
  city VARCHAR(50),
  rating DECIMAL(2,1)
);

INSERT INTO providers (id, name, category, city, rating) VALUES
(1, 'Anu Electricals', 'Electrician', 'Kerala', 4.5),
(2, 'QuickFix Plumbing', 'Plumber', 'Mumbai', 4.2),
(3, 'CleanNest', 'Cleaning', 'Chennai', 4.7),
(4, 'WoodCraft', 'Carpenter', 'Delhi', 4.0),
(5, 'BrightSpark', 'Electrician', 'Kerala', 4.3),
(6, 'FlowRight', 'Plumber', 'Delhi', 3.9),
(7, 'Sparkle Homes', 'Cleaning', 'Gujarat', 4.6),
(8, 'Timber Works', 'Carpenter', 'Goa', 4.1),
(9, 'ColourPro', 'Painter', 'Chennai', 4.4),
(10, 'WallArt', 'Painter', 'Mumbai', 4.8);