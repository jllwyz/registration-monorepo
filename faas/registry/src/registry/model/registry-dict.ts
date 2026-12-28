import { intersect } from '@std/collections';
import DB from '../../db.ts';
import { RegistryDict, Registry, PathCache } from './registry-dict-types.ts';
import { REGISTRY_DB_KEY } from '../../consts.ts';

export class RegistryDictDB extends DB<RegistryDict> {
  key = REGISTRY_DB_KEY;
  private pathCache: PathCache = {};
  private RegistryCache: RegistryDict = {};

  public init() {
    const registryDictLocalStorage = this.getItems();
    console.log('registryDictLocalStorage', registryDictLocalStorage);

    // 如果取出来的值是 falsy：null / undefined / '' 等，就初始化存空对象
    if (!registryDictLocalStorage) {
      console.log('registryDictLocalStorage 不存在,开始初始化...');
      this.setItems({});
    }

    const registryDict = super.get();
    this.setAndRefreshCache(registryDict);
  }

  private setAndRefreshCache(data: RegistryDict): void {
    this.RegistryCache = data;
    Object.values(this.RegistryCache).forEach((registry) => {
      registry.path.forEach((path) => {
        this.pathCache[path] = registry;
      });
    });
    this.set(data); // 写库 / 持久化
  }

  // 删除一个注册的脚本目录，删除前获得需要释放的端口并进行返回
  public deleteFilePath(filePath: string) {
    const registryDict = this.get();
    const item = registryDict[filePath];
    if (!item) {
      // 不存在，按需：抛异常 / 返回 undefined
      return undefined;
    }
    const port = item.port;
    delete registryDict[filePath];
    this.setAndRefreshCache(registryDict);
    return port;
  }

  // 提供一个端点地址时能立即找到对应的脚本地址注册的元数据
  public getTargetUrl(path: string): string | undefined {
    return this.pathCache[path]?.targetUrl;
  }

  // 查询一个脚本地址是否存在
  public ifFilePathExist(filePath: string) {
    const registryDict = this.get();
    return Object.keys(registryDict).includes(filePath);
  }

  override get(): RegistryDict {
    return this.RegistryCache;
  }

  // 查重比对注册地址和已有的地址元数据的地址数组。
  private checkUniquePath(filePath: string, path: string[]) {
    const registryDict = this.get();
    Object.keys(registryDict)
      .filter((x) => x !== filePath)
      .forEach((key) => {
        const intersectPath = intersect(registryDict[key].path, path);
        if (intersectPath.length > 0) {
          throw new Deno.errors.AlreadyExists(`路径 ${intersectPath.join(',')} 已经被注册`);
        }
      });
  }

  // 第一次注册地址
  setRegistry(registry: Registry) {
    this.checkUniquePath(registry.filePath, registry.path);
    // 没有地址冲突，更新地址
    const registryDict = this.get();
    registryDict[registry.filePath] = registry;
    this.setAndRefreshCache(registryDict);
  }

  // 非第一次注册地址，更新地址
  refreshPath(filePath: string, path: string[]) {
    this.checkUniquePath(filePath, path);
    const registryDict = this.get();
    // 没有地址冲突，更新地址的 Path
    registryDict[filePath].path = path;
    this.setAndRefreshCache(registryDict);
  }
}
