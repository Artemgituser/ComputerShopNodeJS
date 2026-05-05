/**
 * DTOs for data validation and sanitization.
 * Following senior-level project mandates.
 */

export class ProductDTO {
  constructor(data) {
    this.name = data.name ? String(data.name).trim() : "";
    this.description = data.description ? String(data.description).trim() : "";
    this.price = data.price ? String(data.price).replace(/[^0-9.]/g, "") : "0";
    this.typeId = data.typeId ? parseInt(data.typeId, 10) : null;
    this.image = data.image || "";
  }

  isValid() {
    return this.name.length > 0 && this.typeId !== null && !isNaN(this.typeId);
  }
}

export class UserDTO {
  constructor(data) {
    this.username = data.username ? String(data.username).trim() : "";
    this.password = data.password || "";
  }

  isValid() {
    return this.username.length >= 3 && this.password.length >= 6;
  }
}
