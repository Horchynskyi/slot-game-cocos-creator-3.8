import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SymbolAnimationComponent')
export class SymbolAnimationComponent extends Component {
    public play(name: string) {}

    public onSymbolTypeChanged(type: unknown) {}
}
