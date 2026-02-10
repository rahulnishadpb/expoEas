import Configs from "../../../../api/Configs";
import { homeJsonDataLocalQA } from "./homeConfigqa";
import { homeJsonDataLocalProd } from "./homeConfigprod";

export const homeJsonDataLocal = Configs.ENV === 'qa' ? homeJsonDataLocalQA : homeJsonDataLocalProd;