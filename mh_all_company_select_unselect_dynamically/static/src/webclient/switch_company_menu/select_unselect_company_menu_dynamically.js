/** @odoo-module **/

import { SwitchCompanyMenu, SwitchCompanyItem } from "@web/webclient/switch_company_menu/switch_company_menu";
import { session } from "@web/session";
import { onMounted } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { patch } from "@web/core/utils/patch";

// Patch the SwitchCompanyMenu component
patch(SwitchCompanyMenu.prototype, {
    setup() {
        super.setup();
        onMounted(() => this.applyDefaultCompanySelection());
    },

    applyDefaultCompanySelection() {
        if (!session.apply_company_default) {
            return;
        }
        const selector = this.companySelector;
        const companyIds = Object.keys(this.companyService.allowedCompanies).map((id) => parseInt(id));
        const defaultCompanyId = session.user_companies.current_company;
        const toggle = (id) => selector.switchCompany("toggle", id);

        if (session.is_allowed_companies) {
            companyIds.forEach((id) => {
                if (!selector.isCompanySelected(id)) {
                    toggle(id);
                }
            });
        } else {
            companyIds.forEach((id) => {
                if (id !== defaultCompanyId && selector.isCompanySelected(id)) {
                    toggle(id);
                }
            });
            if (!selector.isCompanySelected(defaultCompanyId)) {
                toggle(defaultCompanyId);
            }
        }
    },
});
