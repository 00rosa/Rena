// Esquemas de validación para la base de datos
export const databaseSchema = {
  users: {
    table: 'Users',
    columns: {
      id: 'UNIQUEIDENTIFIER PRIMARY KEY',
      email: 'NVARCHAR(256) NOT NULL UNIQUE',
      passwordHash: 'NVARCHAR(500) NOT NULL',
      name: 'NVARCHAR(100) NOT NULL',
      phone: 'NVARCHAR(20) NULL',
      avatarUrl: 'NVARCHAR(500) NULL',
      createdAt: 'DATETIME2 NOT NULL',
      updatedAt: 'DATETIME2 NULL',
      lastLogin: 'DATETIME2 NULL',
      isActive: 'BIT NOT NULL DEFAULT 1',
    },
  },
  categories: {
    table: 'Categories',
    columns: {
      id: 'UNIQUEIDENTIFIER PRIMARY KEY',
      name: 'NVARCHAR(100) NOT NULL',
      description: 'NVARCHAR(500) NULL',
      createdAt: 'DATETIME2 NOT NULL',
      updatedAt: 'DATETIME2 NULL',
      isActive: 'BIT NOT NULL DEFAULT 1',
    },
  },
  products: {
    table: 'Products',
    columns: {
      id: 'UNIQUEIDENTIFIER PRIMARY KEY',
      userId: 'UNIQUEIDENTIFIER NOT NULL',
      title: 'NVARCHAR(200) NOT NULL',
      description: 'NVARCHAR(2000) NOT NULL',
      price: 'DECIMAL(18,2) NOT NULL',
      categoryId: 'UNIQUEIDENTIFIER NOT NULL',
      size: 'NVARCHAR(20) NOT NULL',
      condition: 'INT NOT NULL',
      status: 'INT NOT NULL DEFAULT 1',
      forSale: 'BIT NOT NULL DEFAULT 1',
      forRent: 'BIT NOT NULL DEFAULT 0',
      createdAt: 'DATETIME2 NOT NULL',
      updatedAt: 'DATETIME2 NULL',
      isActive: 'BIT NOT NULL DEFAULT 1',
    },
    foreignKeys: [
      { column: 'userId', references: 'Users(id)', onDelete: 'CASCADE' },
      { column: 'categoryId', references: 'Categories(id)' },
    ],
  },
  productImages: {
    table: 'ProductImages',
    columns: {
      id: 'UNIQUEIDENTIFIER PRIMARY KEY',
      productId: 'UNIQUEIDENTIFIER NOT NULL',
      imageUrl: 'NVARCHAR(500) NOT NULL',
      sortOrder: 'INT NOT NULL DEFAULT 0',
      createdAt: 'DATETIME2 NOT NULL',
      updatedAt: 'DATETIME2 NULL',
      isActive: 'BIT NOT NULL DEFAULT 1',
    },
    foreignKeys: [
      { column: 'productId', references: 'Products(id)', onDelete: 'CASCADE' },
    ],
  },
  messages: {
    table: 'Messages',
    columns: {
      id: 'UNIQUEIDENTIFIER PRIMARY KEY',
      senderId: 'UNIQUEIDENTIFIER NOT NULL',
      receiverId: 'UNIQUEIDENTIFIER NOT NULL',
      productId: 'UNIQUEIDENTIFIER NOT NULL',
      content: 'NVARCHAR(2000) NOT NULL',
      sentAt: 'DATETIME2 NOT NULL',
      isRead: 'BIT NOT NULL DEFAULT 0',
      isActive: 'BIT NOT NULL DEFAULT 1',
    },
    foreignKeys: [
      { column: 'senderId', references: 'Users(id)' },
      { column: 'receiverId', references: 'Users(id)' },
      { column: 'productId', references: 'Products(id)' },
    ],
  },
};

// Índices para mejor performance
export const databaseIndexes = [
  { table: 'Products', columns: ['userId'], name: 'IX_Products_UserId' },
  { table: 'Products', columns: ['categoryId'], name: 'IX_Products_CategoryId' },
  { table: 'Products', columns: ['status'], name: 'IX_Products_Status' },
  { table: 'Products', columns: ['title', 'description'], name: 'IX_Products_Search' },
  { table: 'Users', columns: ['email'], name: 'IX_Users_Email' },
  { table: 'ProductImages', columns: ['productId'], name: 'IX_ProductImages_ProductId' },
  { table: 'Messages', columns: ['senderId', 'receiverId'], name: 'IX_Messages_Conversation' },
];

export default databaseSchema;