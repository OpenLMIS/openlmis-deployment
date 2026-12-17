ARG REFERENCE_UI_VERSION
FROM openlmis/reference-ui:${REFERENCE_UI_VERSION}

COPY default.conf /etc/nginx/conf.d/default.conf
COPY start.html sw-prefix.js /usr/share/nginx/new-ui-default/
