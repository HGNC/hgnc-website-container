#!/usr/bin/env perl
# mod_perl PerlPostConfigRequire module preload for the 8079 dev-tree vhost (per conf.d/jekyll.conf).

use lib qw(/var/www/hgnc/dev/lib/perl5);

use Modern::Perl '2010';
use Apache2::RequestUtil;
use Apache2::Request;
use utf8;
use open qw(:std :utf8);
use Apache2::Const -compile => qw(HTTP_NO_CONTENT HTTP_BAD_REQUEST OK DONE);
use Moose;

1;