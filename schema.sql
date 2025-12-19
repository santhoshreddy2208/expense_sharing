
CREATE DATABASE IF NOT EXISTS expense_sharing;
USE expense_sharing;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  user_name VARCHAR(100)
);

CREATE TABLE user_groups (
  group_id INT AUTO_INCREMENT PRIMARY KEY,
  group_name VARCHAR(100)
);

CREATE TABLE group_members (
  group_id INT,
  user_id INT,
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE expenses (
  expense_id INT AUTO_INCREMENT PRIMARY KEY,
  group_id INT,
  paid_by_user_id INT,
  total_amount DECIMAL(10,2),
  split_type ENUM('EQUAL','EXACT','PERCENT')
);

CREATE TABLE expense_splits (
  expense_id INT,
  user_id INT,
  split_value DECIMAL(10,2)
);

CREATE TABLE user_balances (
  from_user_id INT,
  to_user_id INT,
  balance_amount DECIMAL(10,2),
  PRIMARY KEY (from_user_id, to_user_id)
);
