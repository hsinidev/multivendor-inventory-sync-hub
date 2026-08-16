use rusqlite::{params, Connection, Result};

pub fn seed_initial_inventory(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM master_products")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    let products = vec![
        (
            "prod_1",
            "SKU-DRONE-4K-PRO",
            "Professional 4K Camera Drone (Fly More Combo)",
            120,
            5,
            20,
            420.0,
            "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80"
        ),
        (
            "prod_2",
            "SKU-GIMBAL-3AXIS",
            "3-Axis Smartphone Handheld Stabilizer Gimbal",
            45,
            5,
            15,
            85.0,
            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80"
        ),
        (
            "prod_3",
            "SKU-SOLAR-PANEL-100W",
            "100W Foldable Monocrystalline Solar Panel",
            12,
            5,
            25,
            110.0,
            "https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80"
        ),
    ];

    for p in products {
        conn.execute(
            "INSERT INTO master_products (id, sku, title, physical_stock, safety_buffer, reorder_point, unit_cost, image_url) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
            params![p.0, p.1, p.2, p.3, p.4, p.5, p.6, p.7],
        )?;
    }

    Ok(())
}
