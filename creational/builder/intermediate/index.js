class Query {
  constructor({ table, fields, conditions }) {
    this.table = table;
    this.fields = fields;
    this.conditions = conditions;
  }

  toString() {
    const select = this.fields.join(', ');
    const where = this.conditions.length ? ` WHERE ${this.conditions.join(' AND ')}` : '';
    return `SELECT ${select} FROM ${this.table}${where};`;
  }
}

class QueryBuilder {
  constructor(table) {
    this.table = table;
    this.fields = ['*'];
    this.conditions = [];
  }

  select(...fields) {
    if (fields.length) {
      this.fields = fields;
    }
    return this;
  }

  where(condition) {
    this.conditions.push(condition);
    return this;
  }

  build() {
    if (!this.table) {
      throw new Error('Table name is required');
    }
    return new Query({ table: this.table, fields: this.fields, conditions: this.conditions });
  }
}

module.exports = { QueryBuilder };

if (require.main === module) {
  const query = new QueryBuilder('users')
    .select('id', 'email')
    .where('active = true')
    .where('email LIKE "%@example.com"')
    .build();

  console.log(query.toString());
}
