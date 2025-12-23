-- schema.sql
-- 1. Customers Table: Stores the dynamic email address
CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    company_name VARCHAR(100),
    project_manager_email VARCHAR(150), -- This is editable manually later
    phone_number VARCHAR(20)
);

-- 2. Alerts Table: Stores messages for the Action Center
CREATE TABLE alerts (
    alert_id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(customer_id),
    alert_type VARCHAR(50), -- e.g., 'Maintenance', 'Cleaning'
    message TEXT,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Performance Metrics: Stores Before (Classical) vs After (PredAIoT) data
CREATE TABLE performance_metrics (
    metric_id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(customer_id),
    date DATE,
    metric_name VARCHAR(50), -- e.g., 'Daily Yield kWh'
    value_baseline FLOAT,    -- 'Before' PredAIoT
    value_optimized FLOAT    -- 'After' PredAIoT
);

-- Initial Data Seed (For testing)
INSERT INTO customers (company_name, project_manager_email) 
VALUES ('Al Shams Invest', 'al.shams.invest@gmail.com');