# Maintenance Notes

Prefer small changes that preserve user flows. Before changing a shared component, identify dependent routes.

For each bug fix: reproduce the issue, locate the responsible component, add a regression check, verify the affected and a nearby route, and record behaviour changes. Avoid unnecessary dependencies.