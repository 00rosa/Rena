// Migraciones de base de datos
export const migrations = {
  // Migración inicial - crear tablas
  initial: `
    -- 1. Tabla Categories
    CREATE TABLE Categories (
      Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
      Name NVARCHAR(100) NOT NULL,
      Description NVARCHAR(500) NULL,
      CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
      UpdatedAt DATETIME2 NULL,
      IsActive BIT NOT NULL DEFAULT 1
    );

    -- 2. Tabla Users
    CREATE TABLE Users (
      Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
      Email NVARCHAR(256) NOT NULL UNIQUE,
      PasswordHash NVARCHAR(500) NOT NULL,
      Name NVARCHAR(100) NOT NULL,
      Phone NVARCHAR(20) NULL,
      AvatarUrl NVARCHAR(500) NULL,
      CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
      UpdatedAt DATETIME2 NULL,
      LastLogin DATETIME2 NULL,
      IsActive BIT NOT NULL DEFAULT 1
    );

    -- 3. Tabla Products
    CREATE TABLE Products (
      Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
      UserId UNIQUEIDENTIFIER NOT NULL,
      Title NVARCHAR(200) NOT NULL,
      Description NVARCHAR(2000) NOT NULL,
      Price DECIMAL(18,2) NOT NULL,
      CategoryId UNIQUEIDENTIFIER NOT NULL,
      Size NVARCHAR(20) NOT NULL,
      Condition INT NOT NULL,
      Status INT NOT NULL DEFAULT 1,
      ForSale BIT NOT NULL DEFAULT 1,
      ForRent BIT NOT NULL DEFAULT 0,
      CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
      UpdatedAt DATETIME2 NULL,
      IsActive BIT NOT NULL DEFAULT 1,
      FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
      FOREIGN KEY (CategoryId) REFERENCES Categories(Id)
    );

    -- 4. Tabla ProductImages
    CREATE TABLE ProductImages (
      Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
      ProductId UNIQUEIDENTIFIER NOT NULL,
      ImageUrl NVARCHAR(500) NOT NULL,
      SortOrder INT NOT NULL DEFAULT 0,
      CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
      UpdatedAt DATETIME2 NULL,
      IsActive BIT NOT NULL DEFAULT 1,
      FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE
    );

    -- 5. Tabla Messages
    CREATE TABLE Messages (
      Id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
      SenderId UNIQUEIDENTIFIER NOT NULL,
      ReceiverId UNIQUEIDENTIFIER NOT NULL,
      ProductId UNIQUEIDENTIFIER NOT NULL,
      Content NVARCHAR(2000) NOT NULL,
      SentAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
      IsRead BIT NOT NULL DEFAULT 0,
      IsActive BIT NOT NULL DEFAULT 1,
      FOREIGN KEY (SenderId) REFERENCES Users(Id),
      FOREIGN KEY (ReceiverId) REFERENCES Users(Id),
      FOREIGN KEY (ProductId) REFERENCES Products(Id)
    );
  `,

  // Crear índices
  createIndexes: `
    -- Índices para Products
    CREATE INDEX IX_Products_UserId ON Products(UserId);
    CREATE INDEX IX_Products_CategoryId ON Products(CategoryId);
    CREATE INDEX IX_Products_Status ON Products(Status);
    CREATE INDEX IX_Products_Search ON Products(Title, Description);
    
    -- Índices para Users
    CREATE INDEX IX_Users_Email ON Users(Email);
    
    -- Índices para ProductImages
    CREATE INDEX IX_ProductImages_ProductId ON ProductImages(ProductId);
    
    -- Índices para Messages
    CREATE INDEX IX_Messages_SenderId ON Messages(SenderId);
    CREATE INDEX IX_Messages_ReceiverId ON Messages(ReceiverId);
    CREATE INDEX IX_Messages_ProductId ON Messages(ProductId);
  `,

  // Insertar datos iniciales
  seedData: `
    -- Categorías iniciales
    INSERT INTO Categories (Id, Name, Description) VALUES
    (NEWID(), 'Ropa Deportiva', 'Ropa para deportes y ejercicio'),
    (NEWID(), 'Vestidos', 'Vestidos para ocasiones especiales'),
    (NEWID(), 'Calzado', 'Zapatos y tenis de todas las tallas'),
    (NEWID(), 'Accesorios', 'Bolsos, joyería y complementos'),
    (NEWID(), 'Ropa Casual', 'Ropa informal para el día a día'),
    (NEWID(), 'Ropa Formal', 'Ropa para eventos formales'),
    (NEWID(), 'Ropa de Baño', 'Trajes de baño y ropa playera'),
    (NEWID(), 'Ropa de Invierno', 'Abrigos y ropa para clima frío');

    -- Usuario de prueba (opcional)
    -- INSERT INTO Users (Id, Email, PasswordHash, Name) VALUES 
    -- (NEWID(), 'test@rena.com', 'hashed_password', 'Usuario de Prueba');
  `,

  // Migración para agregar campo de rol de usuario
  addUserRole: `
    ALTER TABLE Users ADD Role NVARCHAR(50) NOT NULL DEFAULT 'user';
    CREATE INDEX IX_Users_Role ON Users(Role);
  `,

  // Migración para agregar campo de ubicación
  addUserLocation: `
    ALTER TABLE Users ADD 
      City NVARCHAR(100) NULL,
      State NVARCHAR(100) NULL,
      Country NVARCHAR(100) NULL;
  `,
};

// Función para ejecutar migraciones
export const runMigrations = async (db: any) => {
  try {
    console.log('Ejecutando migraciones...');
    
    // Ejecutar migración inicial
    await db.exec(migrations.initial);
    
    // Crear índices
    await db.exec(migrations.createIndexes);
    
    // Insertar datos iniciales
    await db.exec(migrations.seedData);
    
    console.log('Migraciones completadas exitosamente');
  } catch (error) {
    console.error('Error en migraciones:', error);
    throw error;
  }
};

export default migrations;