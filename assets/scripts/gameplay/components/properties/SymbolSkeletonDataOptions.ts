import { _decorator, Enum, sp } from 'cc';
import { ESymbolMap } from 'db://assets/scripts/enums';
const { ccclass, property } = _decorator;

@ccclass('SymbolSkeletonDataOption')
class SymbolSkeletonDataOption {
    @property({ type: Enum(ESymbolMap) })
    readonly type: ESymbolMap = ESymbolMap.H1;

    @property(sp.SkeletonData)
    readonly skeletonData: sp.SkeletonData = null;
}

@ccclass('SymbolSkeletonDataOptions')
export class SymbolSkeletonDataOptions {
    @property(SymbolSkeletonDataOption)
    readonly options: SymbolSkeletonDataOption[] = [];

    @property(sp.SkeletonData)
    readonly defaultSkeletonData: sp.SkeletonData = null;
}
