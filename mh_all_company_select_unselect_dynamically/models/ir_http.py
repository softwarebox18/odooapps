# -*- coding: utf-8 -*-
from odoo import models
from odoo.http import request


class IrHttp(models.AbstractModel):
    _inherit = 'ir.http'

    def session_info(self):
        result = super().session_info()
        # sudo: normal users cannot read ir.config_parameter; only this one flag is exposed
        param = self.env['ir.config_parameter'].sudo().get_param(
            'mh_all_company_select_unselect_dynamically.is_allowed_companies')
        select_all = param == 'True'
        result['is_allowed_companies'] = select_all
        # Apply the default only once per login (again if the setting changes),
        # so that the user's own selection is kept afterwards.
        apply_default = bool(request) and request.session.get('mh_company_default') != select_all
        if apply_default:
            request.session['mh_company_default'] = select_all
        result['apply_company_default'] = apply_default
        return result
