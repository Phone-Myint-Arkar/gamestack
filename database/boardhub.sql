CREATE DATABASE IF NOT EXISTS boardhub
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE boardhub;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('member', 'staff', 'admin') NOT NULL DEFAULT 'member',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  min_players INT,
  max_players INT,
  play_time INT,
  stock INT NOT NULL DEFAULT 0,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS borrowings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  game_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  status ENUM('pending','approved','rejected','borrowed','returned','cancelled') NOT NULL DEFAULT 'pending',
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  due_date DATE NULL,
  returned_at DATETIME NULL,
  CONSTRAINT fk_borrowings_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_borrowings_game FOREIGN KEY (game_id) REFERENCES games(id)
);

INSERT INTO games (title, description, category, min_players, max_players, play_time, stock)
VALUES
('Catan', 'Trade resources, build settlements, and compete for the island.', 'Strategy', 3, 4, 90, 4),
('Ticket to Ride', 'Build railway routes across the map and connect destinations.', 'Family', 2, 5, 60, 3),
('Codenames', 'Give one-word clues to help your team find the right agents.', 'Party', 2, 8, 20, 5),
('Azul', 'Draft colourful tiles and create beautiful patterns.', 'Abstract', 2, 4, 45, 2);
