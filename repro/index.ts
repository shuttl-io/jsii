export class Example {
  public async run(): Promise<number> {
    await new Promise<void>(resolve => setTimeout(resolve, 50));
    return this.value();
  }
  public async value(): Promise<number> { return 0; }
}
