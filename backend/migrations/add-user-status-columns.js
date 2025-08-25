const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'onboarding_application',
  password: 'shibin',
  port: 5432,
});

async function addUserStatusColumns() {
  const client = await pool.connect();
  
  try {
    console.log('🔄 Adding status columns to users table...');
    
    // Add form_submitted column if it doesn't exist
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS form_submitted BOOLEAN DEFAULT FALSE
    `);
    console.log('✅ Added form_submitted column');
    
    // Add hr_approved column if it doesn't exist
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS hr_approved BOOLEAN DEFAULT FALSE
    `);
    console.log('✅ Added hr_approved column');
    
    // Add onboarded column if it doesn't exist
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS onboarded BOOLEAN DEFAULT FALSE
    `);
    console.log('✅ Added onboarded column');
    
    // Add join_date column if it doesn't exist
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS join_date DATE
    `);
    console.log('✅ Added join_date column');
    
    console.log('🎉 Successfully added all status columns to users table');
    
  } catch (error) {
    console.error('💥 Migration failed:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

// Run the migration if this file is executed directly
if (require.main === module) {
  addUserStatusColumns()
    .then(() => {
      console.log('Migration completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}

module.exports = { addUserStatusColumns };