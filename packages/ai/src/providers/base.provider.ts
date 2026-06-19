export abstract class BaseProvider {
  protected providerName: string
  protected modelName: string

  constructor(providerName: string, modelName: string) {
    this.providerName = providerName
    this.modelName = modelName
  }

  abstract generateResponse(prompt: string, context?: string): Promise<string>
  abstract generateStructuredResponse<T>(prompt: string, schema: any, context?: string): Promise<T>
}
