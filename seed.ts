import pool from './config/db';

export async function seed() {
  await pool.query(`CREATE TABLE IF NOT EXISTS bunkers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(500) DEFAULT NULL,
    capacity INT DEFAULT 0,
    status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB`);

  await pool.query(`CREATE TABLE IF NOT EXISTS projectors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    model VARCHAR(255) DEFAULT NULL,
    serial_number VARCHAR(255) DEFAULT NULL UNIQUE,
    status ENUM('online', 'offline', 'maintenance', 'error') DEFAULT 'offline',
    bunker_id INT DEFAULT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    lamp_hours INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (bunker_id) REFERENCES bunkers(id) ON DELETE SET NULL
  ) ENGINE=InnoDB`);

  try { await pool.query('CREATE INDEX idx_projectors_bunker_id ON projectors(bunker_id)'); } catch (_) {}
  try { await pool.query('CREATE INDEX idx_projectors_status ON projectors(status)'); } catch (_) {}
  try { await pool.query('CREATE INDEX idx_bunkers_status ON bunkers(status)'); } catch (_) {}

  const [rows] = await pool.query('SELECT COUNT(*) AS cnt FROM bunkers');
  const count = (rows as [{ cnt: number }])[0].cnt;
  if (count > 0) {
    console.log('Demo data already exists, skipping seed');
    return;
  }

  console.log('Seeding demo data...');

  await pool.query(
    `INSERT INTO bunkers (name, location, capacity, status) VALUES
     ('Bunker Alpha', 'Sector 7, Underground Level 3', 5, 'active'),
     ('Bunker Beta', 'North Wing, Basement 1', 3, 'active'),
     ('Bunker Gamma', 'East Corridor, Level 2', 0, 'maintenance')`
  );

  await pool.query(
    `INSERT INTO projectors (name, model, serial_number, status, bunker_id, ip_address, lamp_hours) VALUES
     ('Proj-01', 'Epson EB-2140W', 'EPS-001', 'online', 1, '192.168.1.10', 1200),
     ('Proj-02', 'Epson EB-2140W', 'EPS-002', 'online', 1, '192.168.1.11', 850),
     ('Proj-03', 'Sony VPL-FHZ80', 'SNY-001', 'offline', 1, '192.168.1.12', 3400),
     ('Proj-04', 'Panasonic PT-RZ970', 'PAN-001', 'online', 2, '192.168.1.20', 2200),
     ('Proj-05', 'Panasonic PT-RZ970', 'PAN-002', 'maintenance', 2, '192.168.1.21', 5600),
     ('Proj-06', 'BenQ LU9715', 'BNQ-001', 'online', 3, '192.168.1.30', 400),
     ('Proj-07', 'Epson EB-2140W', 'EPS-003', 'error', null, '192.168.1.99', 7200),
     ('Proj-08', 'Sony VPL-FHZ80', 'SNY-002', 'offline', null, null, 0)`
  );

  console.log('Seeded 3 bunkers and 8 projectors');
}
