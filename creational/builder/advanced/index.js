class Report {
  constructor({ title, sections, metadata }) {
    this.title = title;
    this.sections = sections;
    this.metadata = metadata;
    Object.freeze(this.sections);
    Object.freeze(this.metadata);
    Object.freeze(this);
  }
}

class ReportBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.title = 'Untitled Report';
    this.sections = [];
    this.metadata = { createdAt: new Date().toISOString() };
    return this;
  }

  withTitle(title) {
    this.title = title;
    return this;
  }

  addSection(heading, content) {
    this.sections.push({ heading, content });
    return this;
  }

  withMetadata(key, value) {
    this.metadata[key] = value;
    return this;
  }

  build() {
    if (!this.sections.length) {
      throw new Error('At least one section is required');
    }
    const report = new Report({
      title: this.title,
      sections: [...this.sections],
      metadata: { ...this.metadata },
    });
    this.reset();
    return report;
  }
}

class ReportDirector {
  constructor(builder) {
    this.builder = builder;
  }

  buildExecutiveSummary(data) {
    return this.builder
      .withTitle('Executive Summary')
      .withMetadata('author', data.author)
      .addSection('Highlights', data.highlights.join('; '))
      .addSection('Risks', data.risks.join('; '))
      .build();
  }

  buildTechnicalReport(data) {
    return this.builder
      .withTitle(`${data.project} Technical Report`)
      .withMetadata('version', data.version)
      .addSection('Architecture', data.architecture)
      .addSection('Testing', data.testing)
      .addSection('Deployment', data.deployment)
      .build();
  }
}

module.exports = { ReportBuilder, ReportDirector };

if (require.main === module) {
  const builder = new ReportBuilder();
  const director = new ReportDirector(builder);

  const executive = director.buildExecutiveSummary({
    author: 'Product Team',
    highlights: ['Growth +15%', 'Churn -5%'],
    risks: ['Market saturation', 'Dependency on suppliers'],
  });

  const technical = director.buildTechnicalReport({
    project: 'Apollo',
    version: 'v2.3.1',
    architecture: 'Event-driven microservices with Kafka backbone',
    testing: 'Integration and load tests passing at 99% success rate',
    deployment: 'Blue/green strategy across three regions',
  });

  console.log('Executive report sections:', executive.sections.length);
  console.log('Technical report title:', technical.title);
}
