// Schema Validation Utility
export class SchemaValidator {
  private static readonly VALIDATION_URLS = {
    google: 'https://search.google.com/test/rich-results',
    schema: 'https://validator.schema.org/',
    facebook: 'https://developers.facebook.com/tools/debug/',
    twitter: 'https://cards-dev.twitter.com/validator'
  };

  // Validate schema structure
  static validateSchema(schema: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    // Check required properties
    if (!schema['@context']) {
      errors.push('Missing required @context property');
    }
    
    if (!schema['@type']) {
      errors.push('Missing required @type property');
    }
    
    // Validate LocalBusiness schema
    if (schema['@type'].includes('LocalBusiness')) {
      if (!schema.name) errors.push('LocalBusiness missing name');
      if (!schema.address) errors.push('LocalBusiness missing address');
      if (!schema.telephone) errors.push('LocalBusiness missing telephone');
    }
    
    // Validate Service schema
    if (schema['@type'] === 'Service') {
      if (!schema.provider) errors.push('Service missing provider');
      if (!schema.serviceType) errors.push('Service missing serviceType');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Generate validation report
  static generateValidationReport(schemas: any[]): void {
    console.log('=== Schema Validation Report ===');
    
    schemas.forEach((schema, index) => {
      const validation = this.validateSchema(schema);
      console.log(`\nSchema ${index + 1} (${schema['@type']}):`, 
        validation.isValid ? '✅ Valid' : '❌ Invalid');
      
      if (!validation.isValid) {
        validation.errors.forEach(error => {
          console.log(`  - ${error}`);
        });
      }
    });
    
    console.log('\n=== Testing URLs ===');
    Object.entries(this.VALIDATION_URLS).forEach(([name, url]) => {
      console.log(`${name}: ${url}`);
    });
  }

  // Check for common SEO issues
  static checkSEOOptimization(businessSchema: any): string[] {
    const issues: string[] = [];
    
    if (!businessSchema.aggregateRating) {
      issues.push('Consider adding aggregateRating for rich snippets');
    }
    
    if (!businessSchema.priceRange) {
      issues.push('Add priceRange for better local search visibility');
    }
    
    if (!businessSchema.openingHours) {
      issues.push('Add openingHours for Google My Business integration');
    }
    
    if (!businessSchema.image || businessSchema.image.length < 3) {
      issues.push('Add more high-quality images (minimum 3 recommended)');
    }
    
    if (!businessSchema.sameAs || businessSchema.sameAs.length === 0) {
      issues.push('Add social media links to sameAs property');
    }
    
    return issues;
  }
}

// Usage example
export const validateAllSchemas = async (baseUrl?: string) => {
  const { generateAllSchemas } = await import('./schemaMarkup');
  const schemas = generateAllSchemas(baseUrl);
  
  const allSchemas = [
    schemas.businessSchema,
    schemas.webPageSchema,
    schemas.organizationSchema,
    schemas.septicCleaningSchema,
    schemas.waterSumpSchema,
    schemas.poolCleaningSchema
  ];
  
  SchemaValidator.generateValidationReport(allSchemas);
  
  const seoIssues = SchemaValidator.checkSEOOptimization(schemas.businessSchema);
  if (seoIssues.length > 0) {
    console.log('\n=== SEO Optimization Suggestions ===');
    seoIssues.forEach(issue => console.log(`- ${issue}`));
  }
};