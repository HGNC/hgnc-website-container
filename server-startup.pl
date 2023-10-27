#!/usr/bin/env perl

use lib qw(/var/www/hgnc-live/lib/perl5);

use Modern::Perl '2010';
use Apache2::RequestUtil;
use Apache2::Request;
use utf8;
use open qw(:std :utf8);
use Apache2::Const -compile => qw(HTTP_NO_CONTENT HTTP_BAD_REQUEST OK DONE);
use Moose;
use Moose::Role;
use JSON qw( decode_json encode_json );
use HGNC::DB::Connection;

1;