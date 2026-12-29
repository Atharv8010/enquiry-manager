CREATE DATABASE IF NOT EXISTS enquiry_db CHARACTER SET utf8mb4;
USE enquiry_db;
CREATE TABLE IF NOT EXISTS enquiries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  phone VARCHAR(16) NOT NULL,
  email VARCHAR(120) NOT NULL,
  service VARCHAR(40) NOT NULL,
  message VARCHAR(1000) NOT NULL,
  status ENUM('New','Contacted','Closed') NOT NULL DEFAULT 'New',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (status), INDEX (created_at)
);
INSERT INTO enquiries (name,phone,email,service,message,status,created_at) VALUES
('Asha Verma','9000000001','asha@example.com','Modular kitchen','Need an L-shaped kitchen for a 2BHK flat.','New','2026-12-27 10:15:00'),
('Rohan Patil','9000000002','rohan@example.com','Full home interior','Possession in March, looking for a full design.','Contacted','2026-12-24 16:40:00'),
('Meera Nair','9000000003','meera@example.com','Office interior','Small office for 8 people needs a redesign.','Closed','2026-12-20 09:05:00');
